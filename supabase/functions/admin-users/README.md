# APX.ph admin-users Edge Function

Deploy this function to the APX.ph Supabase project with JWT verification enabled. Supabase injects `SUPABASE_URL`, `SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` into the Edge Function runtime; the service-role key must never be copied into frontend code or committed to the repository.

The function accepts authenticated POST requests with these actions:

- `{ "action": "list" }`
- `{ "action": "create", "email", "password", "display_name", "role" }`
- `{ "action": "update", "user_id", "role", "confirm_email", "banned" }`
- `{ "action": "delete", "user_id" }`

Access is restricted server-side to `admin@apx.ph` or a caller with `app_metadata.role === "admin"`. The initial `admin@apx.ph` allowlist keeps the first administrator usable even though the original account was created before this function existed. After deployment, role changes are stored in `app_metadata`, not user-editable `user_metadata`.
