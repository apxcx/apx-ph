import { createClient } from '@supabase/supabase-js';

// APX.ph uses the active project below. The guard keeps stale static-build environment
// values from sending authentication or Storage requests to an older project.
const activeSupabaseUrl = 'https://rafucymrxdigwphfdxnw.supabase.co';
const activeSupabaseKey = 'sb_publishable_bVg9A4K41mIj3DVgrFljyA_EXPb-B0a0';
const configuredUrl = import.meta.env.VITE_SUPABASE_URL;
const configuredKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY || import.meta.env.VITE_SUPABASE_ANON_KEY;
const configuredForActiveProject = !configuredUrl || configuredUrl === activeSupabaseUrl;
const supabaseUrl = configuredForActiveProject ? (configuredUrl || activeSupabaseUrl) : activeSupabaseUrl;
const supabaseKey = configuredForActiveProject ? (configuredKey || activeSupabaseKey) : activeSupabaseKey;

export const supabase = supabaseUrl && supabaseKey
  ? createClient(supabaseUrl, supabaseKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true
      }
    })
  : null;
