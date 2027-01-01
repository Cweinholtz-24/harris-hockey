import { requireAdmin } from '../../server/auth.js';
import { db } from '../../server/db.js';
import { uuid } from '../../server/fields.js';
import { json, route } from '../../server/http.js';
import { adminData } from '../../server/slots.js';

export const DELETE = route(async (request) => {
  await requireAdmin(request);
  const id = uuid(new URL(request.url).searchParams.get('id'), 'Booking');
  await db().query('delete from bookings where id = $1', [id]);
  return json(await adminData());
});
