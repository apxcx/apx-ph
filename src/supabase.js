import { createClient } from '@supabase/supabase-js';

// The fallback is limited to the public client configuration needed by static GitHub builds.
// Never replace it with a Supabase service-role key.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://rafucymrxdigwphfdxnw.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_bVg9A4K41mIj3DVgrFljyA_EXPb-Ba0';

export const supabase = supabaseUrl && supabaseKey
  ? createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    })
  : null;
