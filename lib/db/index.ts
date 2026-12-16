import { Pool } from 'pg'
import { drizzle } from 'drizzle-orm/node-postgres'
import * as schema from './schema'
import { supabaseCA } from './supabase-ca'

const connectionString = process.env.DATABASE_URL
const isSupabase = connectionString && new URL(connectionString).hostname.endsWith('.pooler.supabase.com')
const pool = new Pool({
  connectionString,
  // A Worker cannot reuse a TCP socket from another request.
  maxUses: 1,
  ssl: isSupabase ? { ca: supabaseCA, rejectUnauthorized: true } : undefined,
})

export const db = drizzle(pool, { schema })
