const corsHeaders = (origin, env) => ({
  'Access-Control-Allow-Origin': isAllowedOrigin(origin, env) ? origin : 'https://apx.ph',
  'Access-Control-Allow-Headers': 'authorization, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Vary': 'Origin'
});

function isAllowedOrigin(origin, env) {
  if (!origin) return false;
  const configured = String(env.ALLOWED_ORIGINS || 'https://apx.ph,http://localhost:3000').split(',').map((value) => value.trim()).filter(Boolean);
  return configured.includes(origin) || origin.endsWith('.manus.computer') || origin.endsWith('.manus.space');
}

function response(body, status, origin, env) {
  return new Response(JSON.stringify(body), { status, headers: { ...corsHeaders(origin, env), 'Content-Type': 'application/json' } });
}

function publicUser(user) {
  return {
    id: user.id,
    email: user.email,
    created_at: user.created_at,
    email_confirmed_at: user.email_confirmed_at,
    last_sign_in_at: user.last_sign_in_at,
    banned_until: user.banned_until,
    user_metadata: user.user_metadata || {},
    app_metadata: user.app_metadata || {}
  };
}

function directoryUser(user) {
  const metadata = user.user_metadata || {};
  return {
    id: user.id,
    email: user.email,
    created_at: user.created_at,
    updated_at: user.updated_at,
    user_metadata: {
      display_name: metadata.display_name || '',
      role: metadata.role || '',
      location: metadata.location || '',
      bio: metadata.bio || '',
      avatar_url: metadata.avatar_url || '',
      availability: metadata.availability || '',
      portfolio: metadata.portfolio || ''
    }
  };
}

function normalizeUsername(value) {
  return String(value || '').trim().toLowerCase().replace(/^@/, '');
}

async function supabaseRequest(env, path, options = {}) {
  const headers = new Headers(options.headers || {});
  headers.set('apikey', env.SUPABASE_SERVICE_ROLE_KEY);
  headers.set('Authorization', `Bearer ${env.SUPABASE_SERVICE_ROLE_KEY}`);
  headers.set('Content-Type', 'application/json');
  return fetch(`${env.SUPABASE_URL.replace(/\/$/, '')}${path}`, { ...options, headers });
}

async function callerFromToken(request, env) {
  const token = request.headers.get('Authorization')?.replace(/^Bearer\s+/i, '');
  if (!token) return null;
  const result = await fetch(`${env.SUPABASE_URL.replace(/\/$/, '')}/auth/v1/user`, { headers: { apikey: env.SUPABASE_ANON_KEY, Authorization: `Bearer ${token}` } });
  if (!result.ok) return null;
  return result.json();
}

function callerIsAdmin(user, env) {
  const configured = String(env.ADMIN_EMAILS || 'admin@apx.ph').split(',').map((value) => value.trim().toLowerCase()).filter(Boolean);
  return Boolean(user?.email && (configured.includes(user.email.toLowerCase()) || user.app_metadata?.role === 'admin' || user.user_metadata?.role === 'admin'));
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get('Origin') || '';
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: corsHeaders(origin, env) });
    if (request.method !== 'POST') return response({ error: 'Method not allowed.' }, 405, origin, env);

    for (const key of ['SUPABASE_URL', 'SUPABASE_ANON_KEY', 'SUPABASE_SERVICE_ROLE_KEY']) {
      if (!env[key]) return response({ error: `Worker secret ${key} is not configured.` }, 500, origin, env);
    }

    let body;
    try { body = await request.json(); } catch { return response({ error: 'Invalid JSON request.' }, 400, origin, env); }

    if (body.action === 'resolve-username') {
      const username = normalizeUsername(body.username);
      if (!username || username.includes('@') || username.length > 80) return response({ error: 'Enter a valid username or email address.' }, 400, origin, env);
      const result = await supabaseRequest(env, '/auth/v1/admin/users?page=1&per_page=1000');
      const payload = await result.json();
      if (!result.ok) return response({ error: 'Unable to resolve the username right now.' }, 503, origin, env);
      const match = (payload.users || []).find((user) => {
        const metadata = user.user_metadata || {};
        const emailName = String(user.email || '').split('@')[0].toLowerCase();
        return [metadata.username, metadata.display_name, emailName].some((value) => normalizeUsername(value) === username);
      });
      if (!match?.email) return response({ error: 'The username or email address is incorrect.' }, 401, origin, env);
      return response({ email: match.email }, 200, origin, env);
    }

    const caller = await callerFromToken(request, env);
    if (!caller) return response({ error: 'Your session is invalid or expired.' }, 401, origin, env);

    if (body.action === 'directory') {
      const result = await supabaseRequest(env, '/auth/v1/admin/users?page=1&per_page=1000');
      const payload = await result.json();
      if (!result.ok) return response({ error: payload.msg || payload.message || 'Unable to load members.' }, result.status, origin, env);
      return response({ users: (payload.users || []).map(directoryUser) }, 200, origin, env);
    }

    if (!callerIsAdmin(caller, env)) return response({ error: 'Admin access is required.' }, 403, origin, env);

    try {
      if (body.action === 'list') {
        const result = await supabaseRequest(env, '/auth/v1/admin/users?page=1&per_page=1000');
        const payload = await result.json();
        if (!result.ok) return response({ error: payload.msg || payload.message || 'Unable to list users.' }, result.status, origin, env);
        return response({ users: (payload.users || []).map(publicUser) }, 200, origin, env);
      }

      if (body.action === 'create') {
        const email = String(body.email || '').trim().toLowerCase();
        const password = String(body.password || '');
        const role = ['admin', 'profile', 'member'].includes(String(body.role)) ? String(body.role) : 'member';
        if (!email.includes('@')) return response({ error: 'A valid email address is required.' }, 400, origin, env);
        if (password.length < 8) return response({ error: 'Password must be at least 8 characters.' }, 400, origin, env);
        const result = await supabaseRequest(env, '/auth/v1/admin/users', { method: 'POST', body: JSON.stringify({ email, password, email_confirm: true, user_metadata: { display_name: String(body.display_name || '').trim() }, app_metadata: { role } }) });
        const payload = await result.json();
        if (!result.ok) return response({ error: payload.msg || payload.message || 'Unable to create user.' }, result.status, origin, env);
        return response({ user: publicUser(payload) }, 200, origin, env);
      }

      const userId = String(body.user_id || '');
      if (!userId) return response({ error: 'A user ID is required.' }, 400, origin, env);
      if (body.action === 'delete') {
        if (userId === caller.id) return response({ error: 'You cannot delete your own admin account.' }, 400, origin, env);
        const result = await supabaseRequest(env, `/auth/v1/admin/users/${encodeURIComponent(userId)}`, { method: 'DELETE' });
        if (!result.ok) { const payload = await result.json(); return response({ error: payload.msg || payload.message || 'Unable to delete user.' }, result.status, origin, env); }
        return response({ ok: true }, 200, origin, env);
      }

      if (body.action === 'update') {
        const updates = {};
        const username = body.username === undefined ? undefined : normalizeUsername(body.username);
        if (username !== undefined && username && !/^[a-z0-9._-]{3,40}$/.test(username)) return response({ error: 'Username must be 3–40 characters using letters, numbers, dots, underscores, or hyphens.' }, 400, origin, env);
        if (username) {
          const directoryResult = await supabaseRequest(env, '/auth/v1/admin/users?page=1&per_page=1000');
          const directoryPayload = await directoryResult.json();
          if (!directoryResult.ok) return response({ error: 'Unable to check username availability.' }, directoryResult.status, origin, env);
          const duplicate = (directoryPayload.users || []).find((user) => user.id !== userId && normalizeUsername(user.user_metadata?.username) === username);
          if (duplicate) return response({ error: 'That username is already in use.' }, 409, origin, env);
        }
        if (typeof body.password === 'string' && body.password) {
          if (body.password.length < 8) return response({ error: 'Password must be at least 8 characters.' }, 400, origin, env);
          updates.password = body.password;
        }
        if (typeof body.role === 'string' && ['admin', 'profile', 'member'].includes(body.role)) {
          if (userId === caller.id && body.role !== 'admin') return response({ error: 'You cannot remove admin access from your own account.' }, 400, origin, env);
          const currentResult = await supabaseRequest(env, `/auth/v1/admin/users/${encodeURIComponent(userId)}`);
          const currentPayload = await currentResult.json();
          if (!currentResult.ok) return response({ error: currentPayload.msg || currentPayload.message || 'Unable to read the current user metadata.' }, currentResult.status, origin, env);
          updates.app_metadata = { ...(currentPayload.app_metadata || {}), role: body.role };
        }
        if (username !== undefined) {
          const currentResult = await supabaseRequest(env, `/auth/v1/admin/users/${encodeURIComponent(userId)}`);
          const currentPayload = await currentResult.json();
          if (!currentResult.ok) return response({ error: currentPayload.msg || currentPayload.message || 'Unable to read the current user metadata.' }, currentResult.status, origin, env);
          updates.user_metadata = { ...(currentPayload.user_metadata || {}) };
          if (username) updates.user_metadata.username = username;
          else delete updates.user_metadata.username;
        }
        if (body.confirm_email === true) updates.email_confirm = true;
        if (typeof body.banned === 'boolean') updates.ban_duration = body.banned ? '876000h' : 'none';
        if (!Object.keys(updates).length) return response({ error: 'No valid changes were supplied.' }, 400, origin, env);
        const result = await supabaseRequest(env, `/auth/v1/admin/users/${encodeURIComponent(userId)}`, { method: 'PUT', body: JSON.stringify(updates) });
        const payload = await result.json();
        if (!result.ok) return response({ error: payload.msg || payload.message || 'Unable to update user.' }, result.status, origin, env);
        return response({ user: publicUser(payload) }, 200, origin, env);
      }

      return response({ error: 'Unknown admin action.' }, 400, origin, env);
    } catch (error) {
      console.error('user-admin-worker error', error);
      return response({ error: 'The user-management request failed.' }, 500, origin, env);
    }
  }
};
