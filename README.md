# ShareNest

Community borrowing and sharing platform. Members post what they need to
borrow; verified neighbours respond.

Built with **Vite 8 + React 19**, backed by **Supabase** (PostgreSQL, Auth,
Row Level Security).

## Running it

```bash
npm install
cp .env.example .env.local   # then fill in your Supabase values
npm run dev
```

`npm run build` produces `dist/`. `npm run preview` serves that build.
`npm run lint` runs oxlint.

## Supabase

Credentials come from Vite env vars, never a committed file:

```
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-publishable-or-anon-key
```

Both are in **Project Settings → API Keys**. Use the anon / publishable key
only — the `service_role` key bypasses Row Level Security and must never reach
the browser.

Without them the app still runs: it falls back to the local demo data in
`src/data/seed.js` and offers a "Continue in demo mode" button instead of
sign-in.

### Database

Run these once in the Supabase SQL editor:

| File | Creates |
|---|---|
| `docs/schema.sql` | `requests` table, RLS policies, six seed rows |
| `docs/profiles.sql` | `profiles` table, RLS, signup trigger, backfill |

### Authentication

Two ways in, both through Supabase Auth:

- **Google OAuth** — needs a Google Cloud OAuth client; the redirect URI is
  `https://<project-ref>.supabase.co/auth/v1/callback`
- **Email magic link** — works out of the box, but Supabase's built-in mailer
  allows only 2 emails/hour and delivers to organisation members. Custom SMTP
  lifts both limits; `docs/email-magic-link.html` is the branded template to
  paste into Authentication → Emails once SMTP is configured.

Add every origin you run from to **Authentication → URL Configuration →
Redirect URLs**, including `http://localhost:5173/**` for local development.

## Project structure

```
src/
  main.jsx              entry; imports both stylesheets
  App.jsx               auth gate, routing, modal and toast state
  constants.js          nav, socials, communities, durations, groups
  data/seed.js          local demo requests and loans
  lib/
    supabase.js         client, or null when unconfigured
    Icon.jsx            inline SVG icon component
    icons-data.js       icon path data
    format.js           row mapping, initials, time-ago, error copy
  hooks/
    useAuth.js          session, Google OAuth, magic link, sign out
    useProfile.js       profile row load, create and save
    useRequests.js      requests and loans, Supabase + localStorage
    useMode.js          light / dark appearance
  components/           Sidebar, Topbar, ProfileMenu, cards, footer, modals
  pages/                Home, Explore, MyBorrowing, Community, Admin
  styles/
    themes.css          brand tokens, light and dark palettes
    styles.css          all interface styling
docs/                   SQL and the email template
legacy-static/          the original no-build HTML/CSS/JS version
```

To rebrand, edit `src/styles/themes.css` only. Nothing else hard-codes a colour.

## Appearance

Light and dark, stored per device under `sharenest_ui_mode` and applied by an
inline script in `index.html` before first paint, so there is no white flash.
The toggle lives in the profile menu.
