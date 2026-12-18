import { getCloudflareContext } from '@opennextjs/cloudflare'
import { Pool } from 'pg'
import { drizzle } from 'drizzle-orm/node-postgres'
import * as schema from './schema'
import { supabaseCA } from './supabase-ca'

export function getDb() {
  // Hyperdrive owns the upstream TLS connection and pool. Bindings are request-scoped.
  const onWorker = process.env.USE_HYPERDRIVE === 'true'
  const connectionString = onWorker
    ? (getCloudflareContext().env as CloudflareEnv & { HYPERDRIVE: { connectionString: string } }).HYPERDRIVE.connectionString
    : process.env.DATABASE_URL
  if (!connectionString) throw new Error('Missing database connection')
  const direct = !onWorker && new URL(connectionString).hostname.endsWith('.pooler.supabase.com')
  const pool = new Pool({
    connectionString,
    maxUses: 1,
    connectionTimeoutMillis: 10000,
    ssl: direct ? { ca: supabaseCA, rejectUnauthorized: true } : undefined,
  })
  return drizzle(pool, { schema })
}
