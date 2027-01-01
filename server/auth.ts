import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';
import { db } from './db.js';
import { Refusal } from './http.js';

const COOKIE = 'hh_admin';
const DAYS = 7;
export const MIN_PASSCODE_LENGTH = 12;

const sha256 = (value: string) => createHash('sha256').update(value).digest();

function passcode(): string {
  const value = process.env.ADMIN_PASSCODE?.trim() ?? '';
  if (value.length < MIN_PASSCODE_LENGTH) {
    console.error(`ADMIN_PASSCODE is missing or shorter than ${MIN_PASSCODE_LENGTH} characters, so Admin stays closed.`);
    throw new Refusal(503, 'Admin is not set up yet.');
  }
  return value;
}

// The passcode is part of the hash, so a new passcode signs every browser out.
const tokenHash = (token: string) => sha256(`${token}\n${passcode()}`).toString('hex');

function readCookie(request: Request): string | undefined {
  for (const part of (request.headers.get('cookie') ?? '').split(';')) {
    const [name, value] = part.trim().split('=');
    if (name === COOKIE && value) return value;
  }
  return undefined;
}

const cookie = (value: string, seconds: number) =>
  `${COOKIE}=${value}; Path=/api/admin; HttpOnly; Secure; SameSite=Strict; Max-Age=${seconds}`;

/** Answers the cookie of a new session, or nothing when the passcode is wrong. */
export async function signIn(given: string): Promise<string | undefined> {
  if (!timingSafeEqual(sha256(given.trim()), sha256(passcode()))) return undefined;
  const token = randomBytes(32).toString('base64url');
  await db().query('delete from admin_sessions where expires_at < now()');
  await db().query(
    'insert into admin_sessions (token_hash, expires_at) values ($1, now() + make_interval(days => $2))',
    [tokenHash(token), DAYS],
  );
  return cookie(token, DAYS * 24 * 60 * 60);
}

export async function signOut(request: Request): Promise<string> {
  const token = readCookie(request);
  if (token) await db().query('delete from admin_sessions where token_hash = $1', [tokenHash(token)]);
  return cookie('', 0);
}

export async function isSignedIn(request: Request): Promise<boolean> {
  const token = readCookie(request);
  if (!token) return false;
  const { rowCount } = await db().query(
    'select 1 from admin_sessions where token_hash = $1 and expires_at > now()',
    [tokenHash(token)],
  );
  return rowCount === 1;
}

export async function requireAdmin(request: Request): Promise<void> {
  if (!(await isSignedIn(request))) throw new Refusal(401, 'Please sign in again.');
}
