# Science Orbit Website Documentation

## Overview

Science Orbit is an academic social platform for scientific research collaboration with role-based access (individual researchers, students, campus administrators), feed/discovery features, leaderboards, achievements, and campus network management.

---

## Project Structure

```
scienceorbitwebsite/
├── .agents/               # AI agent skills and configurations
├── web-app/               # Main Astro application
│   ├── src/
│   │   ├── components/    # UI components
│   │   │   ├── pages/     # React page components
│   │   │   ├── animations.tsx
│   │   │   ├── Link.tsx
│   │   │   ├── SideNavBar.astro
│   │   │   ├── TopAppBar.astro
│   │   │   └── BottomNavBar.astro
│   │   ├── layouts/       # Astro layouts
│   │   │   ├── BareLayout.astro
│   │   │   ├── ClientLayout.tsx
│   │   │   └── Layout.astro
│   │   ├── pages/         # Astro route pages
│   │   ├── styles/
│   │   │   └── globals.css
│   │   └── utils/         # Utilities
│   │       ├── api.ts
│   │       ├── auth.ts
│   │       └── supabase/
│   ├── astro.config.mjs
│   └── package.json
├── CLAUDE.md              # Development guidance
└── package.json           # Root dependencies
```

---

## Technology Stack

| Category | Technology | Version |
|----------|------------|---------|
| Framework | Astro | ^6.1.3 |
| UI Library | React | ^19.2.4 |
| Styling | Tailwind CSS | ^4.2.2 |
| Animation | Framer Motion | ^12.38.0 |
| Icons | Lucide React | ^1.7.0 |
| Database/Auth | Supabase | ^2.101.1 |
| Fonts | Geist Sans/Mono | ^5.x |
| Build Tool | Vite (via Astro) | - |

---

## Pages and Features

| Route | Page | Features |
|-------|------|----------|
| `/` | Home | Hero section, announcement banner, latest publications feed, testimonial |
| `/explore` | Explore | Search, category filters, trending topics, grid/list view, research feed |
| `/directory` | Directory | Campus network grid/list view, search, campus cards with details |
| `/leaderboard` | Leaderboard | Contributor rankings, period filters (week/month/all), field filters, stats |
| `/achievements` | Achievements | Spotlight podium, board analytics, scholar registry |
| `/notifications` | Notifications | Activity stream, mark all read, dismiss notifications |
| `/profile` | Profile | Profile card, expertise areas, achievement history timeline |
| `/campus-insights` | Campus Insights | Node ratings, analytics view, field breakdown, live highlights |
| `/reels` | Reels | Coming soon page for video content |
| `/create` | Create | Publish discovery form, file upload, tag management |
| `/search` | Search | Global search interface, filters, result cards |
| `/login` | Login | Role-based login (User/Student/Campus), form with campus code |
| `/register` | Register | Role-based registration, email verification flow |

---

## Database Schema (Supabase)

### Tables

**profiles** - User profiles
- `id`, `username`, `full_name`, `avatar_url`, `role`, `points`, `field_of_study`

**orbits** - Research posts/discoveries
- `id`, `title`, `description`, `author_id`, `category`, `tags`, `media_url`, `likes_count`, `created_at`
- Relations: `author:profiles(username, full_name, avatar_url, role)`

**campuses** - Educational institutions
- `id`, `name`, `location`, `score`, `students`, `seniors`, `juniors`, `trend`, `color`

**notifications** - User notifications
- `id`, `user_id`, `type`, `action_by`, `content`, `read`, `created_at`

**achievements** - User achievements
- `id`, `user_id`, `title`, `description`, `created_at`

---

## API Functions (`src/utils/api.ts`)

| Function | Purpose |
|----------|---------|
| `getPosts()` | Fetch all orbits with author info, ordered by date |
| `getLeaderboard(period)` | Get top 50 profiles by points |
| `getCampuses()` | Fetch all campuses ordered by score |
| `getUserProfile(userId)` | Get profile, orbits, and achievements for a user |
| `getNotifications(userId)` | Get user's notifications |
| `markNotificationsRead(userId)` | Mark all notifications as read |

---

## Authentication System (`src/utils/auth.ts`)

- **Login**: `login(email, password, role, campusCode?)` - Role-based redirects
- **Signup**: `signup(email, password, role, campusCode?)` - Stores role in metadata
- **Logout**: `logout()` - Signs out and redirects to `/login`
- **Roles**: `user`, `student`, `campus` (institution admin)
- **Redirect Logic**:
  - admin → `/admin`
  - student → `/student-centre`
  - campus → `/campus-portal`
  - others → `/`

---

## UI Components

### Layouts
- **BareLayout.astro**: Minimal HTML shell for auth pages
- **ClientLayout.tsx**: Full app shell with sidebar, top bar, mobile nav, animated content
- **Layout.astro**: Classic Astro layout (legacy) with SideNavBar, TopAppBar, BottomNavBar

### Shared Components
- **Link.tsx**: Basic anchor wrapper
- **animations.tsx**: Reusable animation primitives
  - `PageTransition` - Page-level entrance animation
  - `ScrollReveal` - Scroll-triggered reveals
  - `StaggerContainer/StaggerItem` - Staggered animations
  - `AnimatedCounter` - Number counting animation
  - `FloatingElement` - Floating motion
  - `TypingText` - Typewriter effect
  - `ParticleField` - Rising particle background
  - `Tooltip` - Hover tooltips
  - `MagneticButton` - Cursor-follow repulsion
  - `OrbitLogo` - Animated logo
  - `Marquee` - Scrolling ticker

---

## Design System (`globals.css`)

### Color Palette
- Background: `#F8FAFC` (Snow Base)
- Primary: `#4F46E5` (Indigo-600)
- Secondary: `#0F172A` (Slate-900)
- Accent: `#F97316` (Orange-500)
- Success: `#10B981`
- Error: `#EF4444`

### Typography
- Headlines: Space Grotesk
- Body: Inter

### Utility Classes
- `.glass` - Glassmorphism effect
- `.premium-card` - Elevated card with hover effects
- `.btn-primary` - Primary button style
- `.material-symbols-outlined` - Material icons configuration

---

## Configuration

### Astro Config (`astro.config.mjs`)
```javascript
site: process.env.ASTRO_SITE || undefined,
base: process.env.ASTRO_BASE || undefined,
integrations: [react()],
vite: { plugins: [tailwindcss()] }
```

### TypeScript (`tsconfig.json`)
- Strict Astro preset
- Path alias: `@/*` → `src/*`
- React JSX with `react-jsx` transform

---

## Environment Variables

Required for Supabase:
```
PUBLIC_SUPABASE_URL
PUBLIC_SUPABASE_ANON_KEY
```
(Fallbacks: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`)

---

## Development Commands

```bash
npm --prefix web-app install    # Install dependencies
npm --prefix web-app run dev    # Start dev server
npm --prefix web-app run build  # Production build
npm --prefix web-app run preview # Preview production build
npm --prefix web-app run astro -- <args>  # Run Astro CLI directly
```

---

## Rendering Model

- **Astro pages** (`src/pages/*.astro`): Server-rendered shells
- **React islands** (`client:load`): Client-side interactivity
- Most pages use: `BareLayout` + `ClientLayout` + page component
- Auth pages (`/login`, `/register`): Only bare layout + React component

---

## Key Files Summary

| File | Purpose |
|------|---------|
| `src/layouts/ClientLayout.tsx` | Main app shell (sidebar, topbar, mobile nav) |
| `src/styles/globals.css` | Design tokens and global styles |
| `src/utils/supabase/client.ts` | Browser Supabase client factory |
| `src/utils/api.ts` | Data fetching functions |
| `src/utils/auth.ts` | Authentication helpers |
| `src/components/animations.tsx` | Animation utilities |
