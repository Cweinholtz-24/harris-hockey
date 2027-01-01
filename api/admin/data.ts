import { requireAdmin } from '../../server/auth.js';
import { json, route } from '../../server/http.js';
import { adminData } from '../../server/slots.js';

export const GET = route(async (request) => {
  await requireAdmin(request);
  return json(await adminData());
});
