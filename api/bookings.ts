import { transaction } from '../server/db.js';
import { emailCoach } from '../server/email.js';
import { email, oneOf, optionalText, text, uuid, whole } from '../server/fields.js';
import { json, limit, readJson, Refusal, route } from '../server/http.js';
import { TODAY } from '../server/slots.js';

export const POST = route(async (request) => {
  const body = await readJson(request);
  const requestId = uuid(body.requestId, 'Request');
  const slotId = uuid(body.slotId, 'Session');
  const playerName = text(body, 'playerName', 'Player name', 100);
  const playerAge = whole(body, 'playerAge', 'Player age', 4, 65);
  const playerLevel = text(body, 'playerLevel', 'Skill level', 100);
  const parentName = text(body, 'parentName', 'Parent name', 100);
  const parentEmail = email(body, 'parentEmail', 'Email address');
  const parentPhone = text(body, 'parentPhone', 'Phone number', 40);
  const sessionChoice = oneOf(body, 'sessionChoice', 'Session option', ['single', 'double', 'standard']);
  const notes = optionalText(body, 'notes', 'Notes', 1000);
  if (body.waiverAccepted !== true) throw new Refusal(400, 'Please agree to the liability waiver first.');

  await limit(request, 'booking', 20, 60);

  const { booking, isNew } = await transaction(async (client) => {
    // Locks the session, so two people cannot both take its last spot.
    const { rows: [slot] } = await client.query(
      `select *, date >= ${TODAY} as upcoming from schedule_slots where id = $1 for update`,
      [slotId],
    );
    if (!slot || !slot.upcoming) throw new Refusal(404, 'This session is no longer available.');

    const { rows: [counts] } = await client.query(
      `select count(*)::int as booked, max(id::text) filter (where request_id = $2) as "sameId",
              max(price) filter (where request_id = $2) as "samePrice"
         from bookings where slot_id = $1`,
      [slotId, requestId],
    );
    const details = {
      programTitle: slot.program_title as string,
      date: slot.date as string,
      time: `${slot.start_time} - ${slot.end_time}`,
      location: slot.location as string,
      playerName,
    };
    // The same form sent twice (a lost answer, a second tap) is one booking.
    if (counts.sameId) {
      return { booking: { ...details, id: counts.sameId, price: counts.samePrice, bookedCount: counts.booked }, isNew: false };
    }
    if (slot.is_locked) throw new Refusal(409, 'This session is closed for new registrations.');
    if (counts.booked >= slot.max_capacity) throw new Refusal(409, 'This session is now full. Nothing was booked.');
    if (sessionChoice === 'double' && slot.double_price == null) {
      throw new Refusal(400, 'This session has no double option.');
    }

    const price: number = sessionChoice === 'double' ? slot.double_price : slot.single_price;
    const { rows: [row] } = await client.query(
      `insert into bookings (request_id, slot_id, player_name, player_age, player_level, parent_name,
                             parent_email, parent_phone, session_choice, price, notes, waiver_accepted_at)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, now()) returning id`,
      [requestId, slotId, playerName, playerAge, playerLevel, parentName, parentEmail, parentPhone, sessionChoice, price, notes],
    );
    return { booking: { ...details, id: row.id as string, price, bookedCount: counts.booked + 1 }, isNew: true };
  });

  if (isNew) {
    await emailCoach(
      `New booking: ${playerName}, ${booking.programTitle}, ${booking.date}`,
      [
        `${playerName} is booked for ${booking.programTitle}.`,
        '',
        `When: ${booking.date}, ${booking.time}`,
        `Where: ${booking.location}`,
        `Option: ${sessionChoice === 'double' ? 'double / back-to-back' : sessionChoice === 'single' ? 'single session' : 'standard'}, $${booking.price} (not paid online)`,
        '',
        `Player: ${playerName}, age ${playerAge}, ${playerLevel}`,
        `Parent / contact: ${parentName}`,
        `Phone: ${parentPhone}`,
        `Email: ${parentEmail}`,
        // Notes can be medical, so they stay behind the Admin sign-in.
        ...(notes ? ['', 'The parent left a note about the player. Read it in the Admin portal, on the session roster.'] : []),
      ],
      { email: parentEmail, name: parentName },
    );
  }
  return json({ booking }, isNew ? 201 : 200);
});
