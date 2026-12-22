# RO'YA — Creative Studio

A bilingual Arabic/English creative-studio website with a public portfolio, client portal, and Supabase-powered admin area.

## Included
- `index.html`: public portfolio.
- `admin.html`: private admin sign-in and project manager.
- `styles.css`: responsive black and gold design.
- `app.js`: public project listing, category filters, language switch, project viewer.
- `admin.js`: sign-in, create/edit/delete projects.
- `config.js`: Supabase URL, public anon/publishable key, and public contact details.
- `supabase-schema.sql`: database tables, row-level security and media bucket policies.

## Step 1 — Create the Supabase project
1. Create a project at https://supabase.com/dashboard.
2. Open Project Settings → API (or API Keys).
3. Copy the Project URL and the public anon/publishable key.
4. Paste them into `config.js`.
   - Do not use the `service_role` key in browser code.
5. Open SQL Editor, create a query, paste all of `supabase-schema.sql`, and run it.

## Database migration note (after these fixes)

The current admin uploader stores files in the Supabase bucket named `maged-media`. The SQL file also creates the `site_settings` table used by the website customization panel. After the code changes are merged, open Supabase → SQL Editor and run the updated `supabase-schema.sql` file. It is designed to keep existing project rows and uploaded objects; it does not delete portfolio content. It replaces legacy media policies with administrator-checked policies for `maged-media`.

## Step 2 — Create your private admin login
1. In Supabase, open Authentication → Users.
2. Add a user using your own email and a strong password.
3. Copy that user's UUID.
4. In SQL Editor run the following, replacing the placeholder:
   `insert into public.admin_users (user_id) values ('YOUR-AUTH-USER-UUID');`
5. Open `admin.html` on your deployed site and sign in.
6. Keep the admin password private. Never share your Supabase service-role key.

## Step 3 — Deploy the RO'YA Cloudflare Worker
The repository's `wrangler.jsonc` names the Worker `roya` and points to `worker.js`. Deployments should target that Worker, not a separately named `maged-portfolio` Worker. From a trusted deployment environment with the Cloudflare account already authenticated, run `npx wrangler deploy`. Do not create a second Pages project for this repository unless you intentionally migrate the deployment architecture.

## Step 4 — Add projects
1. Visit `https://roya.baaaaato.workers.dev/admin.html`.
2. Sign in with the admin user created in Supabase.
3. Add title, category, media type, video/image URL and optional cover URL.
4. Tick Published to show it publicly. Untick it to save as a draft.
5. Use Edit or Delete on an existing project.

## Media URL notes
- YouTube: paste the regular watch URL or youtu.be URL.
- Google Drive: paste a share URL such as `https://drive.google.com/file/d/FILE_ID/view`; make sure the file is shared as Anyone with the link → Viewer.
- Direct video: use a direct MP4/WebM URL hosted somewhere that allows public playback.
- Image: paste a direct image URL. A public image URL is required.
- The cover image URL is optional; it is used for the project card preview.

## Important security notes
- The admin page is not listed in public navigation and is marked `noindex`, but that is not the security boundary. Supabase Authentication and Row Level Security policies are the actual protection.
- Public visitors can only read published projects. Only user IDs inserted into `admin_users` can manage content.
- Never put a Supabase `service_role` secret in `config.js`, GitHub, or any browser-side file.
- Free-plan limits and provider terms can change. Large video files are better hosted on a video platform; store links in the project database.


## Step 5 — Enable client sign-in with Google and Facebook

The website already uses Supabase Auth for email/password. Social sign-in also uses Supabase OAuth, but each provider must be enabled with credentials from its developer console.

1. In Supabase, open **Authentication → URL Configuration**.
2. Set **Site URL** to your deployed website origin:
   `https://roya.baaaaato.workers.dev`
3. Add the exact redirect URL below to **Redirect URLs**:
   `https://roya.baaaaato.workers.dev/`
   If you later use a custom domain, add its root URL too. The website sends visitors back to the current page origin/path.
4. Open **Authentication → Providers → Google**. Enable Google, then enter the Google OAuth Client ID and Client Secret created in Google Cloud Console. In Google Cloud, configure the authorized redirect URI shown by the Supabase provider setup page (the Supabase callback URL, not the website URL).
5. Open **Authentication → Providers → Facebook**. Enable Facebook, then enter the Facebook App ID and App Secret from Meta for Developers. In the Facebook Login product settings, add the Supabase callback URL shown in the Supabase provider setup page as the Valid OAuth Redirect URI.
6. Save both providers and test each button in a private/incognito browser window.

**Important:** Google Client Secret and Facebook App Secret belong only in the Supabase dashboard. Never put them in `config.js`, browser JavaScript, GitHub, or messages. The public website code cannot activate provider accounts by itself; valid provider credentials and matching callback/redirect allowlists are required.


## Step 6 — Activate the client portal database
The client area stores customer profiles and project requests in two additional tables: `client_profiles` and `client_requests`.
After applying `supabase-schema.sql`, run `roya-security-hardening-migration.sql` once in Supabase SQL Editor. It adds the project PDF URL field and tightens client-side row-level security checks. Review the SQL and take a database backup before applying it to production. It does not delete project rows or uploaded media.
