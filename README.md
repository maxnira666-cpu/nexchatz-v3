# NexChatz V3 — Living Crystal

React + Vite application for NexChatz, Chat Beyond Borders. V3 keeps the existing Supabase project and Cloudflare Worker API in place while refreshing the app experience.

## Stack
- React 18 + Vite
- Tailwind CSS + Framer Motion
- Supabase Auth, Postgres REST, Realtime, and Storage
- Existing Cloudflare Worker API: `https://app.nexchatz.workers.dev`
- Vercel for frontend hosting

## Local setup
1. Copy `.env.example` to `.env.local`.
2. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (the publishable/anon key) using the public values from your project settings.
3. Run `npm ci`.
4. Run `npm run dev`.

The Vite dev server proxies `/api` requests to the existing Worker. Production `/api/*` requests use the Vercel same-origin function in `api/[...path].js`, which proxies the existing Worker and preserves its auth cookies without changing the Worker CORS policy. Never add a Supabase service-role/secret key, Redis token, or other server secret to a Vite environment variable.

## V3 updates
- Living Crystal introduction page with animated orb and responsive layout.
- Centered glass login and signup panels.
- Light theme by default and a persistent dark-theme alternative.
- Remember-me option persists the session only in browser storage; it does not track or store the visitor's IP address.
- Floating capsule navigation with scroll-aware behavior.
- Mobile top bar hides on downward scroll and returns when scrolling upward.
- Profile menu now contains sign-out; sign-out is not shown in the Home navigation.
- Discover has a dedicated search field.
- Existing feed, Moments, profile, notifications, and message flows retained.
- Chat Rooms remains labeled as a design preview until room persistence and membership authorization are connected.

## Backend migration policy
The existing Supabase schema remains authoritative. No tables, policies, production Worker routes, or existing users/posts are replaced by this frontend conversion. Confirm Row Level Security and Storage policies before opening production access to new features.
