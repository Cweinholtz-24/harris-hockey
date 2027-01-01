import { json, route } from '../server/http.js';
import { publicSlots } from '../server/slots.js';

// Vercel keeps the answer for a minute, so a busy page does not ask the database each time.
// A booking checks the real number of spots itself.
export const GET = route(async () =>
  json({ slots: await publicSlots() }, 200, { 'Cache-Control': 'public, max-age=0, s-maxage=60' }),
);
