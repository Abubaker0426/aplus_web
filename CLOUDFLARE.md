# A-Plus Mobiles on Workers

Use Node 24 and npm. Install with `npm ci`. Run `npm run dev` for Next.js development.

## Private settings

Generate a fresh random inventory password before launch. Keep at least 20 characters.
Use the Cloudflare dashboard's encrypted runtime secrets for `MOBILE_ADMIN_PASSWORD`
and `DATABASE_URL` (the private Supabase pooler URI). Never add either value to
Git, public build variables or wrangler.jsonc. PHONE_INVENTORY is already set to
postgres in wrangler.jsonc. Email alerts remain optional.

## Build and release

Production connects to Supabase using the HYPERDRIVE binding. The localhost
connection in wrangler.jsonc is only for OpenNext's local emulator. For a
database-backed Worker preview set CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_HYPERDRIVE
in the local shell to a test database URI. Regular Next.js development uses DATABASE_URL.

1. Run `npx tsc --noEmit` and `npm run build:worker`. Use Linux or WSL for OpenNext
   if Windows cannot create the standalone build's symlinks.
2. Run `npx wrangler deploy --dry-run` to check the compressed size before release.
3. For a local Worker preview put development secrets in an ignored .dev.vars
   file and run `npm run preview`. Prefer test data for previews.
4. For Git integration choose Workers, connect the GitHub repository and use
   the name `aplus-mobiles`, branch `main`, build command `npm run build:worker`
   and deploy command `npx opennextjs-cloudflare deploy`. Set runtime secrets
   before sharing the URL. For a manual release use `npm run deploy` after login.
5. Test the public catalogue, a private inventory draft and a test enquiry
   against Supabase. Verify private images are inaccessible after sign-out.
