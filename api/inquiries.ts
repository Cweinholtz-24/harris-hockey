import { db } from '../server/db.js';
import { emailCoach } from '../server/email.js';
import { email, optionalText, text, uuid } from '../server/fields.js';
import { json, limit, readJson, route } from '../server/http.js';

export const POST = route(async (request) => {
  const body = await readJson(request);
  const requestId = uuid(body.requestId, 'Request');
  const name = text(body, 'name', 'Name', 100);
  const address = email(body, 'email', 'Email address');
  const phone = text(body, 'phone', 'Phone number', 40);
  const programInterest = text(body, 'programInterest', 'Program', 200);
  const preferredLocation = text(body, 'preferredLocation', 'Location', 200);
  const playerAgeLevel = text(body, 'playerAgeLevel', 'Player age', 100);
  const message = optionalText(body, 'message', 'Message', 3000);

  await limit(request, 'inquiry', 10, 60);

  const { rowCount } = await db().query(
    `insert into inquiries (request_id, name, email, phone, program_interest, preferred_location, player_age_level, message)
     values ($1, $2, $3, $4, $5, $6, $7, $8) on conflict (request_id) do nothing`,
    [requestId, name, address, phone, programInterest, preferredLocation, playerAgeLevel, message],
  );
  if (rowCount === 1) {
    await emailCoach(
      `New inquiry: ${name}, ${programInterest}`,
      [
        `${name} asked about ${programInterest}.`,
        '',
        `Phone: ${phone}`,
        `Email: ${address}`,
        `Player: ${playerAgeLevel}`,
        `Preferred location: ${preferredLocation}`,
        ...(message ? ['', message] : []),
      ],
      { email: address, name },
    );
  }
  return json({ ok: true }, 201);
});
