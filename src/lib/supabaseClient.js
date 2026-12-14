import { createClient } from '@supabase/supabase-js'

// Public browser-safe Supabase project URL & publishable key (enforced by Postgres RLS)
const DEFAULT_SUPABASE_URL = 'https://rbmsgmugablsqxxwevfd.supabase.co'
const DEFAULT_SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_VEuE9v0n-T_uiIHQ0J13SA_HI1gWB23'

export const supabaseUrl = (import.meta.env.VITE_SUPABASE_URL || DEFAULT_SUPABASE_URL).trim()
export const supabasePublishableKey = (
  import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  DEFAULT_SUPABASE_PUBLISHABLE_KEY
).trim()

export const STUDIO_OWNER_EMAIL = (
  import.meta.env.VITE_ADMIN_EMAIL || '01.mabhusubhani@gmail.com'
)
  .trim()
  .toLowerCase()

export const isSupabaseConfigured = Boolean(supabaseUrl && supabasePublishableKey)

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabasePublishableKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null
