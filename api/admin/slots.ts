import { requireAdmin } from '../../server/auth.js';
import { db } from '../../server/db.js';
import { uuid } from '../../server/fields.js';
import { json, readJson, Refusal, route } from '../../server/http.js';
import { adminData, insertSlots, slotValues, updateSlot } from '../../server/slots.js';

// Every change answers with the schedule as it is now.

export const POST = route(async (request) => {
  await requireAdmin(request);
  const { slots } = await readJson(request);
  if (!Array.isArray(slots) || slots.length < 1 || slots.length > 60) throw new Refusal(400, 'Send 1 to 60 sessions.');
  await insertSlots(slots.map((slot) => slotValues(slot && typeof slot === 'object' ? slot : {})));
  return json(await adminData(), 201);
});

export const PUT = route(async (request) => {
  await requireAdmin(request);
  const body = await readJson(request);
  await updateSlot(uuid(body.id, 'Session'), slotValues(body));
  return json(await adminData());
});

export const DELETE = route(async (request) => {
  await requireAdmin(request);
  const id = uuid(new URL(request.url).searchParams.get('id'), 'Session');
  await db().query('delete from schedule_slots where id = $1', [id]);
  return json(await adminData());
});
