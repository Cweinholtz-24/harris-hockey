import { createHash } from 'node:crypto';
import { db, NotConfigured } from './db.js';

/** An answer the visitor may read. Anything else that goes wrong is a plain 500. */
export class Refusal extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

export function json(body: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
}

type Handler = (request: Request) => Promise<Response>;

export function route(handler: Handler): Handler {
  return async (request) => {
    try {
      return await handler(request);
    } catch (error) {
      if (error instanceof Refusal) return json({ error: error.message }, error.status);
      if (error instanceof NotConfigured) {
        console.error(error.message);
        return json({ error: 'Online booking is not available right now.' }, 503);
      }
      // The message only: a database error's details can hold what a parent typed.
      console.error(`${request.method} ${new URL(request.url).pathname} failed:`, (error as Error).message);
      return json({ error: 'Something went wrong on our side.' }, 500);
    }
  };
}

export async function readJson(request: Request): Promise<Record<string, unknown>> {
  // A form on another website cannot send this content type without asking first.
  if (!request.headers.get('content-type')?.startsWith('application/json')) {
    throw new Refusal(415, 'Send JSON.');
  }
  const text = await request.text();
  if (text.length > 100_000) throw new Refusal(413, 'That is too much text.');
  let body: unknown;
  try {
    body = JSON.parse(text);
  } catch {
    throw new Refusal(400, 'That request could not be read.');
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new Refusal(400, 'That request could not be read.');
  }
  return body as Record<string, unknown>;
}

/** Counts this try, then refuses when the address made too many. */
export async function limit(request: Request, kind: string, max: number, minutes: number): Promise<void> {
  // Vercel sets this header itself; a visitor cannot choose it.
  const address = request.headers.get('x-real-ip') ?? 'unknown';
  const who = createHash('sha256').update(address).digest('hex').slice(0, 32);
  await db().query('insert into rate_events (kind, who) values ($1, $2)', [kind, who]);
  const { rows } = await db().query(
    `select count(*)::int as tries from rate_events
      where kind = $1 and who = $2 and at > now() - make_interval(mins => $3)`,
    [kind, who, minutes],
  );
  await db().query(`delete from rate_events where at < now() - interval '1 day'`);
  if (rows[0].tries > max) {
    throw new Refusal(429, `Too many tries. Please wait ${minutes} minutes and try again.`);
  }
}
