import { Pool, types, type PoolClient } from 'pg';
import { attachDatabasePool } from '@vercel/functions';

// A date column stays the text it is ("2027-04-18"), never a Date in some time zone.
types.setTypeParser(types.builtins.DATE, (value) => value);
types.setTypeParser(types.builtins.NUMERIC, Number);

let pool: Pool | undefined;

export class NotConfigured extends Error {}

export function db(): Pool {
  if (!pool) {
    const connectionString = process.env.DATABASE_URL || process.env.POSTGRES_URL;
    if (!connectionString) throw new NotConfigured('DATABASE_URL is not set');
    pool = new Pool({ connectionString, max: 5, idleTimeoutMillis: 5000, connectionTimeoutMillis: 10000 });
    pool.on('error', (error) => console.error('Idle database connection failed:', error.message));
    attachDatabasePool(pool);
  }
  return pool;
}

export async function transaction<T>(work: (client: PoolClient) => Promise<T>): Promise<T> {
  const client = await db().connect();
  try {
    await client.query('begin');
    const result = await work(client);
    await client.query('commit');
    return result;
  } catch (error) {
    await client.query('rollback').catch(() => undefined);
    throw error;
  } finally {
    client.release();
  }
}
