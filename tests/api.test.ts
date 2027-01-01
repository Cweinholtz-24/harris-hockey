import { readFileSync } from 'node:fs';
import { randomUUID } from 'node:crypto';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { db } from '../server/db.js';
import * as schedule from '../api/schedule.js';
import * as bookings from '../api/bookings.js';
import * as inquiries from '../api/inquiries.js';
import * as session from '../api/admin/session.js';
import * as data from '../api/admin/data.js';
import * as slots from '../api/admin/slots.js';
import * as adminBookings from '../api/admin/bookings.js';
import * as adminInquiries from '../api/admin/inquiries.js';

// These need a real PostgreSQL server, and they empty its tables:
//   TEST_DATABASE_URL=postgresql://postgres@127.0.0.1:5432/harris_test npm test
const testDatabase = process.env.TEST_DATABASE_URL;
const PASSCODE = 'only-for-these-tests';

const call = async (handler: (request: Request) => Promise<Response>, method = 'GET', body?: unknown, options: { cookie?: string; ip?: string; query?: string } = {}) => {
  const response = await handler(new Request(`https://site.test/api/x${options.query ?? ''}`, {
    method,
    headers: {
      ...(body !== undefined && { 'content-type': 'application/json' }),
      ...(options.cookie && { cookie: options.cookie }),
      'x-real-ip': options.ip ?? '203.0.113.1',
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  }));
  return { status: response.status, headers: response.headers, body: await response.json() };
};

const inDays = (days: number) => new Date(Date.now() + days * 86_400_000).toISOString().slice(0, 10);

const slot = (changes = {}) => ({
  programId: 'spring-summer-clinics', programTitle: 'Edgework', date: inDays(10), startTime: '09:00 AM',
  endTime: '10:00 AM', location: 'Rink 1', instructor: 'Coach', maxCapacity: 2, singlePrice: 30,
  doublePrice: 50, sessionType: 'single', ageGroup: 'Squirt', notes: '', ...changes,
});

const booking = (slotId: string, changes = {}) => ({
  requestId: randomUUID(), slotId, playerName: 'Test Player', playerAge: '11', playerLevel: 'Peewee',
  parentName: 'Test Parent', parentEmail: 'parent@example.com', parentPhone: '716 555 0100',
  sessionChoice: 'single', notes: 'asthma', waiverAccepted: true, ...changes,
});

const signIn = async () => {
  const { headers } = await call(session.POST, 'POST', { passcode: PASSCODE });
  return headers.get('set-cookie')!.split(';')[0];
};

const addSlot = async (changes = {}) => {
  const answer = await call(slots.POST, 'POST', { slots: [slot(changes)] }, { cookie: await signIn() });
  expect(answer.status).toBe(201);
  return answer.body.slots.at(-1).id as string;
};

describe.skipIf(!testDatabase)('the server', () => {
  const sent: { to: unknown; subject: string; textContent: string }[] = [];

  beforeAll(async () => {
    process.env.DATABASE_URL = testDatabase;
    process.env.BREVO_API_KEY = 'test';
    process.env.BOOKING_EMAIL_FROM = 'site@example.com';
    process.env.BOOKING_EMAIL_TO = 'coach@example.com';
    await db().query(readFileSync('db/schema.sql', 'utf8'));
  });

  beforeEach(async () => {
    process.env.ADMIN_PASSCODE = PASSCODE;
    sent.length = 0;
    vi.stubGlobal('fetch', async (_url: string, init: RequestInit) => {
      sent.push(JSON.parse(init.body as string));
      return new Response('{}', { status: 201 });
    });
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    await db().query('truncate schedule_slots, bookings, inquiries, admin_sessions, rate_events');
  });

  afterAll(() => db().end());

  it('saves a booking, counts the spot and emails the coach without the notes', async () => {
    const id = await addSlot();
    const answer = await call(bookings.POST, 'POST', booking(id));
    expect(answer.status).toBe(201);
    expect(answer.body.booking).toMatchObject({ programTitle: 'Edgework', date: inDays(10), price: 30, bookedCount: 1 });

    const saved = await call(data.GET, 'GET', undefined, { cookie: await signIn() });
    expect(saved.body.slots[0].registrations[0]).toMatchObject({ playerName: 'Test Player', playerAge: 11, notes: 'asthma', price: 30 });

    expect(sent).toHaveLength(1);
    expect(sent[0].to).toEqual([{ email: 'coach@example.com' }]);
    expect(sent[0].textContent).toContain('716 555 0100');
    expect(sent[0].textContent).not.toContain('asthma');
  });

  it('never shows a visitor who is booked', async () => {
    const id = await addSlot();
    await call(bookings.POST, 'POST', booking(id));
    const answer = await call(schedule.GET);
    expect(answer.body.slots).toHaveLength(1);
    expect(answer.body.slots[0].bookedCount).toBe(1);
    expect(JSON.stringify(answer.body)).not.toMatch(/Test P|parent@|716|asthma|registrations/);
  });

  it('gives the last spot to one of two people who ask at the same moment', async () => {
    const id = await addSlot({ maxCapacity: 1 });
    const answers = await Promise.all([1, 2, 3, 4].map(() => call(bookings.POST, 'POST', booking(id))));
    expect(answers.map((answer) => answer.status).sort()).toEqual([201, 409, 409, 409]);
    expect(sent).toHaveLength(1);
  });

  it('counts the same form sent twice once, also when it took the last spot', async () => {
    const id = await addSlot({ maxCapacity: 1 });
    const form = booking(id);
    const first = await call(bookings.POST, 'POST', form);
    const second = await call(bookings.POST, 'POST', form);
    expect(second.status).toBe(200);
    expect(second.body.booking.id).toBe(first.body.booking.id);
    expect(sent).toHaveLength(1);
  });

  it('takes the price from the schedule, never from the browser', async () => {
    const id = await addSlot();
    const answer = await call(bookings.POST, 'POST', booking(id, { sessionChoice: 'double', price: 1, pricePaid: 1 }));
    expect(answer.body.booking.price).toBe(50);
  });

  it('refuses a past, closed or unknown session, a missing waiver and bad details', async () => {
    const past = await addSlot({ date: inDays(-3) });
    const closed = await addSlot({ isLocked: true });
    const open = await addSlot();
    const status = async (form: object) => (await call(bookings.POST, 'POST', form)).status;
    expect(await status(booking(past))).toBe(404);
    expect(await status(booking(randomUUID()))).toBe(404);
    expect(await status(booking(closed))).toBe(409);
    expect(await status(booking(open, { waiverAccepted: false }))).toBe(400);
    expect(await status(booking(open, { parentEmail: 'nobody' }))).toBe(400);
    expect(await status(booking(open, { playerAge: 'x' }))).toBe(400);
    expect((await call(schedule.GET)).body.slots.map((found: { bookedCount: number }) => found.bookedCount)).toEqual([0, 0]);
  });

  it('keeps the booking when the email cannot be sent', async () => {
    vi.stubGlobal('fetch', async () => { throw new Error('down'); });
    expect((await call(bookings.POST, 'POST', booking(await addSlot()))).status).toBe(201);
  });

  it('saves an inquiry once and emails the coach', async () => {
    const form = {
      requestId: randomUUID(), name: 'Test Parent', email: 'parent@example.com', phone: '716 555 0100',
      programInterest: 'Team Training', preferredLocation: 'Rink', playerAgeLevel: 'Peewee', message: 'Hello',
    };
    expect((await call(inquiries.POST, 'POST', form)).status).toBe(201);
    await call(inquiries.POST, 'POST', form);
    expect(sent).toHaveLength(1);

    const cookie = await signIn();
    const [inquiry] = (await call(data.GET, 'GET', undefined, { cookie })).body.inquiries;
    expect(inquiry).toMatchObject({ name: 'Test Parent', message: 'Hello', status: 'New' });
    const changed = await call(adminInquiries.PATCH, 'PATCH', { id: inquiry.id, status: 'Contacted' }, { cookie });
    expect(changed.body.inquiries[0].status).toBe('Contacted');
    const gone = await call(adminInquiries.DELETE, 'DELETE', undefined, { cookie, query: `?id=${inquiry.id}` });
    expect(gone.body.inquiries).toEqual([]);
  });

  it('lets a coach change a session, remove a booking and delete the session', async () => {
    const cookie = await signIn();
    const id = await addSlot();
    await call(bookings.POST, 'POST', booking(id));
    const changed = await call(slots.PUT, 'PUT', { ...slot({ maxCapacity: 5, doublePrice: null }), id }, { cookie });
    expect(changed.body.slots[0]).toMatchObject({ maxCapacity: 5, doublePrice: null, bookedCount: 1 });
    const bookingId = changed.body.slots[0].registrations[0].id;
    const removed = await call(adminBookings.DELETE, 'DELETE', undefined, { cookie, query: `?id=${bookingId}` });
    expect(removed.body.slots[0].bookedCount).toBe(0);
    const deleted = await call(slots.DELETE, 'DELETE', undefined, { cookie, query: `?id=${id}` });
    expect(deleted.body.slots).toEqual([]);
  });

  it('opens nothing in Admin without a session', async () => {
    const id = randomUUID();
    const answers = await Promise.all([
      call(data.GET),
      call(slots.POST, 'POST', { slots: [slot()] }),
      call(slots.PUT, 'PUT', { ...slot(), id }),
      call(slots.DELETE, 'DELETE', undefined, { query: `?id=${id}` }),
      call(adminBookings.DELETE, 'DELETE', undefined, { query: `?id=${id}` }),
      call(adminInquiries.PATCH, 'PATCH', { id, status: 'New' }),
      call(adminInquiries.DELETE, 'DELETE', undefined, { query: `?id=${id}` }),
      call(data.GET, 'GET', undefined, { cookie: 'hh_admin=made-up' }),
    ]);
    expect(answers.map((answer) => answer.status)).toEqual(Array(8).fill(401));
  });

  it('signs in with the right passcode only, and out again', async () => {
    expect((await call(session.POST, 'POST', { passcode: 'wrong' })).status).toBe(401);
    expect((await call(session.POST, 'POST', { passcode: 5 })).status).toBe(401);
    const { headers } = await call(session.POST, 'POST', { passcode: PASSCODE });
    expect(headers.get('set-cookie')).toMatch(/HttpOnly; Secure; SameSite=Strict/);
    const cookie = headers.get('set-cookie')!.split(';')[0];
    expect((await call(session.GET, 'GET', undefined, { cookie })).body.signedIn).toBe(true);
    await call(session.DELETE, 'DELETE', undefined, { cookie });
    expect((await call(session.GET, 'GET', undefined, { cookie })).body.signedIn).toBe(false);
  });

  it('signs everybody out when the passcode changes', async () => {
    const cookie = await signIn();
    process.env.ADMIN_PASSCODE = 'another-long-passcode';
    expect((await call(data.GET, 'GET', undefined, { cookie })).status).toBe(401);
  });

  it('keeps Admin closed without a passcode, or with a short one', async () => {
    for (const value of ['', 'short-one']) {
      process.env.ADMIN_PASSCODE = value;
      expect((await call(session.POST, 'POST', { passcode: value })).status).toBe(503);
    }
  });

  it('stops guessing after ten tries from one address', async () => {
    for (let i = 0; i < 10; i++) expect((await call(session.POST, 'POST', { passcode: 'guess' })).status).toBe(401);
    expect((await call(session.POST, 'POST', { passcode: PASSCODE })).status).toBe(429);
    expect((await call(session.POST, 'POST', { passcode: PASSCODE }, { ip: '203.0.113.2' })).status).toBe(200);
  });
});
