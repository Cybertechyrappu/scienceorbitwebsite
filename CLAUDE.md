# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development commands

- Install dependencies (root, if needed): `npm install`
- Install app dependencies: `npm --prefix web-app install`
- Start dev server: `npm --prefix web-app run dev`
- Build production app: `npm --prefix web-app run build`
- Preview production build: `npm --prefix web-app run preview`
- Run Astro CLI directly: `npm --prefix web-app run astro -- <args>`

### Lint and tests

- No lint script is currently configured in `web-app/package.json`.
- No test framework or test scripts are currently configured in this repo.
- Single-test command: not available until a test runner is added.

## High-level architecture

This repo is an Astro 6 app in `web-app/` with React islands and Tailwind v4 styling. The top-level `package.json` only pins a minimal dependency set; day-to-day app work happens inside `web-app`.

### Rendering model and page composition

- Routes live in `web-app/src/pages/*.astro`.
- Most routes use `BareLayout` plus a client-loaded React shell:
  - Astro page imports `ClientLayout` and a page component, then mounts both with `client:load`.
- Auth pages (`/login`, `/register`) render only their React page component inside `BareLayout`.
- There is also a classic Astro `Layout.astro` with top/side/bottom nav components, but current route pages are primarily wired through `ClientLayout.tsx`.

### UI structure

- `src/layouts/ClientLayout.tsx` is the main app shell (desktop sidebar, top bar, mobile nav, animated content container).
- Feature screens are React components under `src/components/pages/` (Home, Explore, Directory, Leaderboard, Profile, Reels, Create, Notifications, etc.).
- Shared visual primitives/animation wrappers are in `src/components/animations.tsx`.
- Shared link wrapper is `src/components/Link.tsx`.
- Global design tokens/theme utilities are centralized in `src/styles/globals.css` using Tailwind v4 `@theme` custom properties.

### Data and auth layer

- Supabase browser client factory: `src/utils/supabase/client.ts`.
- API helpers in `src/utils/api.ts` query tables like `orbits`, `profiles`, `campuses`, and `notifications`.
- Auth helpers in `src/utils/auth.ts` handle login/signup/logout and role-based redirects.

Important nuance: `src/utils/supabase/server.ts` and `src/utils/supabase/middleware.ts` use Next.js APIs (`next/headers`, `next/server`) and appear to be legacy or migration remnants rather than active Astro runtime paths.

### Config and environment

- Astro config: `web-app/astro.config.mjs`
  - React integration via `@astrojs/react`
  - Tailwind via `@tailwindcss/vite`
  - `site` and `base` come from `ASTRO_SITE` / `ASTRO_BASE`
- TypeScript config: `web-app/tsconfig.json`
  - strict Astro preset
  - path alias `@/* -> src/*`
- Supabase client code expects public env vars:
  - `PUBLIC_SUPABASE_URL` and `PUBLIC_SUPABASE_ANON_KEY`
  - with fallback checks for `NEXT_PUBLIC_*` names in some files

## Repository-specific notes

- No `.cursorrules`, `.cursor/rules`, or `.github/copilot-instructions.md` are present.
- Root `README.md` is currently a generic GitLab template and does not document project-specific workflows.