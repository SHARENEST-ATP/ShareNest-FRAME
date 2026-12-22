import { createClient } from '@supabase/supabase-js'

/**
 * Supabase client.
 *
 * Credentials come from Vite env vars, not a committed config file:
 *   VITE_SUPABASE_URL
 *   VITE_SUPABASE_ANON_KEY
 * Put them in .env.local (gitignored). See .env.example.
 *
 * `supabase` is null when the project is not configured, so the app can
 * fall back to local demo data instead of crashing.
 */

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

export const authProblem = url && key ? '' : 'config'

export const supabase =
  url && key ? createClient(url, key) : null

if (!supabase) {
  console.warn(
    'ShareNest: set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in .env.local to enable sign-in and live data. Using local demo data for now.',
  )
}
