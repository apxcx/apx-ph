# APX.ph user-management Worker

This Worker replaces the Supabase Edge Function for admin user management. It validates the APX.ph Supabase access token through `/auth/v1/user`, restricts requests to `admin@apx.ph` or an `app_metadata.role` of `admin`, and calls the Supabase Auth Admin REST API with the Worker-only service-role secret.

From this directory, configure the Worker secrets without committing them:

```sh
npx wrangler secret put SUPABASE_URL
npx wrangler secret put SUPABASE_ANON_KEY
npx wrangler secret put SUPABASE_SERVICE_ROLE_KEY
npx wrangler deploy
```

Set the resulting `workers.dev` URL as `VITE_ADMIN_WORKER_URL` in the APX.ph frontend deployment. The Worker accepts authenticated POST requests with `list`, `create`, `update`, and `delete` actions. Test an unauthenticated request first; it must return HTTP 401. Then sign in as `admin@apx.ph` and submit a test `create` request from the Admin → User Management screen. The new account is created with `email_confirm: true`.
