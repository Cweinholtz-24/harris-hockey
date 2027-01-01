import { isSignedIn, signIn, signOut } from '../../server/auth.js';
import { json, limit, readJson, Refusal, route } from '../../server/http.js';

export const GET = route(async (request) => json({ signedIn: await isSignedIn(request) }));

export const POST = route(async (request) => {
  const { passcode } = await readJson(request);
  await limit(request, 'sign-in', 10, 15);
  const cookie = typeof passcode === 'string' ? await signIn(passcode) : undefined;
  if (!cookie) throw new Refusal(401, 'That passcode is not right.');
  return json({ signedIn: true }, 200, { 'Set-Cookie': cookie });
});

export const DELETE = route(async (request) =>
  json({ signedIn: false }, 200, { 'Set-Cookie': await signOut(request) }),
);
