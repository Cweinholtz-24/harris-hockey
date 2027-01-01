import { db } from './db.js';
import { Refusal } from './http.js';
import { day, number, oneOf, optionalText, text, whole } from './fields.js';

const SLOT_FIELDS = `
  s.id, s.program_id as "programId", s.program_title as "programTitle", s.date,
  s.start_time as "startTime", s.end_time as "endTime", s.location, s.instructor,
  s.max_capacity as "maxCapacity", s.single_price as "singlePrice", s.double_price as "doublePrice",
  s.session_type as "sessionType", s.age_group as "ageGroup", s.notes, s.is_locked as "isLocked",
  (select count(*)::int from bookings b where b.slot_id = s.id) as "bookedCount"`;

/** The rinks' own day, whatever time zone the server runs in. */
export const TODAY = `(now() at time zone 'America/New_York')::date`;

/** What every visitor may see: sessions from today on, with how many are booked and never by whom. */
export async function publicSlots() {
  const { rows } = await db().query(
    `select ${SLOT_FIELDS} from schedule_slots s where s.date >= ${TODAY} order by s.date, s.created_at`,
  );
  return rows;
}

/** Everything, with the players. For a signed-in coach only. */
export async function adminData() {
  const [slots, bookings, inquiries] = await Promise.all([
    db().query(`select ${SLOT_FIELDS} from schedule_slots s order by s.date, s.created_at`),
    db().query(
      `select id, slot_id as "slotId", player_name as "playerName", player_age as "playerAge",
              player_level as "playerLevel", parent_name as "parentName", parent_email as "parentEmail",
              parent_phone as "parentPhone", session_choice as "sessionChoice", price, notes,
              created_at as "createdAt"
         from bookings order by created_at`,
    ),
    db().query(
      `select id, name, email, phone, program_interest as "programInterest",
              preferred_location as "preferredLocation", player_age_level as "playerAgeLevel",
              message, status, created_at as "createdAt"
         from inquiries order by created_at desc`,
    ),
  ]);
  return {
    slots: slots.rows.map((slot) => ({
      ...slot,
      registrations: bookings.rows.filter((booking) => booking.slotId === slot.id),
    })),
    inquiries: inquiries.rows,
  };
}

const COLUMNS = [
  'program_id', 'program_title', 'date', 'start_time', 'end_time', 'location', 'instructor',
  'max_capacity', 'single_price', 'double_price', 'session_type', 'age_group', 'notes', 'is_locked',
];

/** The values of COLUMNS, in that order. */
export function slotValues(body: Record<string, unknown>): unknown[] {
  return [
    text(body, 'programId', 'Program', 100),
    text(body, 'programTitle', 'Title', 200),
    day(body, 'date', 'Date'),
    text(body, 'startTime', 'Start time', 20),
    text(body, 'endTime', 'End time', 20),
    text(body, 'location', 'Location', 200),
    optionalText(body, 'instructor', 'Instructor', 100),
    whole(body, 'maxCapacity', 'Capacity', 1, 100),
    number(body, 'singlePrice', 'Single fee', 0, 10000),
    body.doublePrice == null ? null : number(body, 'doublePrice', 'Double fee', 0, 10000),
    oneOf(body, 'sessionType', 'Session type', ['single', 'double', 'private', 'team']),
    optionalText(body, 'ageGroup', 'Age group', 200),
    optionalText(body, 'notes', 'Notes', 2000),
    body.isLocked === true,
  ];
}

export async function insertSlots(slots: unknown[][]): Promise<void> {
  const width = COLUMNS.length;
  const rows = slots.map((_, row) => `(${COLUMNS.map((_, column) => `$${row * width + column + 1}`).join(', ')})`);
  await db().query(`insert into schedule_slots (${COLUMNS.join(', ')}) values ${rows.join(', ')}`, slots.flat());
}

export async function updateSlot(id: string, values: unknown[]): Promise<void> {
  const { rowCount } = await db().query(
    `update schedule_slots set ${COLUMNS.map((column, index) => `${column} = $${index + 2}`).join(', ')} where id = $1`,
    [id, ...values],
  );
  if (rowCount === 0) throw new Refusal(404, 'That session is no longer on the schedule.');
}
