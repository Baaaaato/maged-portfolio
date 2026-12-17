# MAGED Portfolio

A bilingual (Arabic / English), dark cinematic portfolio with a private Supabase-powered admin area.

## Included
- `index.html`: public portfolio.
- `admin.html`: private admin sign-in and project manager.
- `styles.css`: responsive black and gold design.
- `app.js`: public project listing, category filters, language switch, project viewer.
- `admin.js`: sign-in, project management, bilingual website text editor, contact/brand settings, skills editor, and PDF library manager.
- `config.js`: Supabase URL, public anon/publishable key, and public contact details.
- `supabase-schema.sql`: database tables, row-level security, media bucket policies, editable site content, and PDF document library.

## Step 1 — Create the Supabase project
1. Create a project at https://supabase.com/dashboard.
2. Open Project Settings → API (or API Keys).
3. Copy the Project URL and the public anon/publishable key.
4. Paste them into `config.js`.
   - Do not use the `service_role` key in browser code.
5. Open SQL Editor, create a query, paste all of `supabase-schema.sql`, and run it.

## Database migration note (after these fixes)

The current admin uploader stores files in the Supabase bucket named `maged-media`. The SQL file also creates the `site_settings` table used by the website customization panel. After the code changes are merged, open Supabase → SQL Editor and run the updated `supabase-schema.sql` file. It is designed to keep existing project rows and uploaded objects; it does not delete portfolio content. It replaces legacy media policies with administrator-checked policies for `maged-media`.

## Flexible content and PDF documents

The admin dashboard includes editable English and Arabic text for the navigation, hero labels, buttons, category filters, footer, PDF section, and other visible copy. The site name, logo, contact details, and skills can also be changed without editing code.

PDF files can be uploaded from the admin dashboard (up to 50 MB each) and displayed in a public Documents section with view and download links. The migration adds the `portfolio_documents` table and its access policies while preserving existing projects and stored media.

## Step 2 — Create your private admin login
1. In Supabase, open Authentication → Users.
2. Add a user using your own email and a strong password.
3. Copy that user's UUID.
4. In SQL Editor run the following, replacing the placeholder:
   `insert into public.admin_users (user_id) values ('YOUR-AUTH-USER-UUID');`
5. Open `admin.html` on your deployed site and sign in.
6. Keep the admin password private. Never share your Supabase service-role key.

## Step 3 — Publish on Cloudflare Pages
1. Create a GitHub repository named `maged-portfolio`.
2. Upload all files from this folder to the repository root (not the zip file itself).
3. In Cloudflare Dashboard choose Workers & Pages → Create → Pages → Connect to Git.
4. Select your GitHub repository.
5. Framework preset: None. Build command: leave blank. Build output directory: `/` (or `.` if the dashboard requires it).
6. Deploy. Cloudflare gives you a free `*.pages.dev` address.

## Step 4 — Add projects
1. Visit `https://YOUR-SITE.pages.dev/admin.html`.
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
