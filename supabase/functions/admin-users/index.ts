import { createClient } from 'npm:@supabase/supabase-js@2';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS'
};

const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

const isAdmin = (user: { email?: string; app_metadata?: Record<string, unknown> }) => user.email?.toLowerCase() === 'admin@apx.ph' || user.app_metadata?.role === 'admin';

const safeUser = (user: Record<string, unknown>) => ({
  id: user.id,
  email: user.email,
  created_at: user.created_at,
  email_confirmed_at: user.email_confirmed_at,
  last_sign_in_at: user.last_sign_in_at,
  banned_until: user.banned_until,
  user_metadata: user.user_metadata || {},
  app_metadata: user.app_metadata || {}
});

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return json({ error: 'Method not allowed.' }, 405);

  const supabaseUrl = Deno.env.get('SUPABASE_URL');
  const anonKey = Deno.env.get('SUPABASE_ANON_KEY');
  const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');
  if (!supabaseUrl || !anonKey || !serviceRoleKey) return json({ error: 'Supabase server configuration is incomplete.' }, 500);

  const authorization = req.headers.get('Authorization');
  if (!authorization?.startsWith('Bearer ')) return json({ error: 'Missing authorization.' }, 401);
  const token = authorization.replace('Bearer ', '');
  const callerClient = createClient(supabaseUrl, anonKey, { global: { headers: { Authorization: `Bearer ${token}` } } });
  const { data: { user: caller }, error: callerError } = await callerClient.auth.getUser();
  if (callerError || !caller) return json({ error: 'Your session is invalid or expired.' }, 401);
  if (!isAdmin(caller)) return json({ error: 'Admin access is required.' }, 403);

  const admin = createClient(supabaseUrl, serviceRoleKey, { auth: { autoRefreshToken: false, persistSession: false } });
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return json({ error: 'Invalid JSON request.' }, 400); }

  try {
    if (body.action === 'list') {
      const { data, error } = await admin.auth.admin.listUsers({ page: 1, perPage: 1000 });
      if (error) throw error;
      return json({ users: (data.users || []).map((user) => safeUser(user as unknown as Record<string, unknown>)) });
    }

    if (body.action === 'create') {
      const email = String(body.email || '').trim().toLowerCase();
      const password = String(body.password || '');
      const role = ['admin', 'profile', 'member'].includes(String(body.role)) ? String(body.role) : 'member';
      if (!email || !email.includes('@')) return json({ error: 'A valid email address is required.' }, 400);
      if (password.length < 8) return json({ error: 'Password must be at least 8 characters.' }, 400);
      const { data, error } = await admin.auth.admin.createUser({ email, password, email_confirm: true, user_metadata: { display_name: String(body.display_name || '').trim() }, app_metadata: { role } });
      if (error) throw error;
      return json({ user: data.user ? safeUser(data.user as unknown as Record<string, unknown>) : null });
    }

    const userId = String(body.user_id || '');
    if (!userId) return json({ error: 'A user ID is required.' }, 400);
    if (body.action === 'delete') {
      if (userId === caller.id) return json({ error: 'You cannot delete your own admin account.' }, 400);
      const { error } = await admin.auth.admin.deleteUser(userId);
      if (error) throw error;
      return json({ ok: true });
    }

    if (body.action === 'update') {
      const updates: Record<string, unknown> = {};
      if (typeof body.role === 'string' && ['admin', 'profile', 'member'].includes(body.role)) updates.app_metadata = { role: body.role };
      if (body.confirm_email === true) updates.email_confirm = true;
      if (typeof body.banned === 'boolean') updates.ban_duration = body.banned ? '876000h' : 'none';
      if (!Object.keys(updates).length) return json({ error: 'No valid changes were supplied.' }, 400);
      const { data, error } = await admin.auth.admin.updateUserById(userId, updates);
      if (error) throw error;
      return json({ user: data.user ? safeUser(data.user as unknown as Record<string, unknown>) : null });
    }

    return json({ error: 'Unknown admin action.' }, 400);
  } catch (error) {
    console.error('admin-users error', error);
    return json({ error: error instanceof Error ? error.message : 'The admin operation failed.' }, 400);
  }
});
