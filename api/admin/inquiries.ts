import { requireAdmin } from '../../server/auth.js';
import { db } from '../../server/db.js';
import { oneOf, uuid } from '../../server/fields.js';
import { json, readJson, route } from '../../server/http.js';
import { adminData } from '../../server/slots.js';

export const PATCH = route(async (request) => {
  await requireAdmin(request);
  const body = await readJson(request);
  const status = oneOf(body, 'status', 'Status', ['New', 'Contacted', 'Booked', 'Archived']);
  await db().query('update inquiries set status = $2 where id = $1', [uuid(body.id, 'Inquiry'), status]);
  return json(await adminData());
});

export const DELETE = route(async (request) => {
  await requireAdmin(request);
  const id = uuid(new URL(request.url).searchParams.get('id'), 'Inquiry');
  await db().query('delete from inquiries where id = $1', [id]);
  return json(await adminData());
});
