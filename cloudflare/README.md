# APX.ph user-management Worker

The production APX.ph Worker is configured at the repository root. It serves the Vite build and forwards `/api/admin` requests to this protected user-management handler.

This Worker replaces the Supabase Edge Function for admin user management. It validates the APX.ph Supabase access token through `/auth/v1/user`, restricts requests to `admin@apx.ph` or an `app_metadata.role` of `admin`, and calls the Supabase Auth Admin REST API with the Worker-only service-role secret.

Configure the secrets on the production `apx-ph` Worker without committing them:

```sh
npx wrangler secret put SUPABASE_URL
npx wrangler secret put SUPABASE_ANON_KEY
npx wrangler secret put SUPABASE_SERVICE_ROLE_KEY
npx wrangler deploy
```

The frontend defaults to the same-origin `/api/admin` route, so a separate Worker URL is not required. The Worker accepts authenticated POST requests with `list`, `create`, `update`, and `delete` actions. Test an unauthenticated `POST /api/admin` request first; it must return HTTP 401. Then sign in as an administrator and submit a test `create` request from the Admin → User Management screen. The new account is created with `email_confirm: true`.
