# QWEN.md - Science Orbit Website Editing History

## Project Overview
Science Orbit is a professional platform for breakthrough research, orbital engineering, and global scientific collaboration. Built with Astro, Tailwind CSS, and TypeScript.

---

## UI Design Implementation (Session: April 8, 2026)

### 1. New UI Design Implementation
**File:** `new ui design.md`

Implemented complete new UI design as specified:

#### Navbar (TopAppBar)
- **Left:** Logo (`/images/logo.png`) + "Science Orbit" text
- **Center:** Navigation links - News, Researches, Articles, Campuses, Achievements, Announcements
- **Right:** Create post icon (edit_note), Notifications icon with badge, Login/Signup button
- **Below navbar:** Centered pill-shaped search bar

#### Main Page Dashboard
- Small faded heading "Welcome to" with larger bold "Science Orbit" below
- Bio text: "A professional platform for breakthrough research, orbital engineering, and global scientific collaboration."
- Two pill-shaped buttons: Sign Up (primary) and Login (outlined)
- Analytics section with 3 cards: Active Researchers (12,543), Published Articles (8,921), Global Campuses (342)
- Latest announcement card (circular rectangle) with submission button inside

### 2. Removed Old UI Elements
**Files modified:**
- `src/layouts/Layout.astro` - Removed SideNavBar, BottomNavBar, floating "New Discovery" button
- `src/components/TopAppBar.astro` - Complete rewrite

**Files deleted:**
- `src/components/SideNavBar.astro`
- `src/components/BottomNavBar.astro`
- `src/components/animations.tsx`
- `src/components/Link.tsx`

### 3. Removed Old Pages
**Pages directory cleaned** - Only `index.astro` kept

**Deleted from `src/pages/`:**
- achievements.astro
- campus-insights.astro
- create.astro
- directory.astro
- explore.astro
- leaderboard.astro
- login.astro (initially deleted, later recreated)
- notifications.astro
- profile.astro
- reels.astro
- register.astro (initially deleted, later recreated)
- search.astro
- submit.astro

**Deleted from `src/components/pages/`:**
- AchievementsPage.tsx
- CampusInsightsPage.tsx
- CreatePage.tsx
- DirectoryPage.tsx
- ExplorePage.tsx
- LeaderboardPage.tsx
- LoginPage.tsx
- NotificationsPage.tsx
- ProfilePage.tsx
- ReelsPage.tsx
- RegisterPage.tsx
- SearchPage.tsx

**Kept:** `HomePage.tsx`

### 4. Mobile UI Enhancements

#### Compact Analytics (Mobile)
**File:** `src/pages/index.astro`
- Changed to `grid-cols-3` on mobile (3 cards in a row)
- Reduced text sizes: `text-2xl` numbers, `text-[10px]` labels
- Reduced padding: `py-4 px-2`
- Shortened labels: "Researchers", "Articles", "Campuses"
- Smaller gaps: `gap-3` on mobile

#### Mobile Navigation - Animated Dropdown
**File:** `src/components/TopAppBar.astro`
- Replaced sidebar with dropdown menu for mobile
- Hamburger menu button (☰) toggles dropdown
- Staggered animation: items fade in one-by-one with 60ms delay
- Smooth height + opacity transitions
- Icon toggles between menu ↔ close
- Includes Sign In and Sign Up links at bottom (separated by border)
- No logo/text duplication in dropdown

**Features:**
- Liquid glass blur effect (`backdrop-blur-xl`)
- No box strokes on nav items
- Active state: `bg-primary/10 text-primary` with check_circle icon
- Inactive state: `hover:bg-primary/5`

### 5. Login & Register Pages
**Files created:**
- `src/pages/login.astro`
- `src/pages/register.astro`

#### Login Page (`/login`)
**Three user type selection cards:**
1. **Normal User** - `person` icon, "General research enthusiast"
2. **Student** - `school` icon, "Academic learner"
3. **Campus Admin** - `admin_panel_settings` icon, "Institution manager"

**Form features:**
- Clicking a role highlights the card and reveals login form
- Email + Password fields
- Remember me checkbox
- Forgot password link
- Back button to return to role selection
- Sign up link to register page
- Fade-in animation on form reveal

#### Register Page (`/register`)
**Three user type selection cards:** (same as login)

**Form features:**
- Full Name field
- Email Address field
- Role-specific conditional fields:
  - **Student:** Institution Name field appears
  - **Campus Admin:** Campus Code field appears
  - **Normal User:** No extra fields
- Password + Confirm Password fields
- Terms of Service checkbox
- Back button to return to role selection
- Sign in link to login page
- Fade-in animation on form reveal

### 6. Navigation Updates
**Files modified:**
- `src/components/TopAppBar.astro` - Login/Signup button links to `/login`
- `src/pages/index.astro` - CTA buttons link to `/register` and `/login`

**Mobile dropdown additions:**
- Sign In link (`/login`)
- Sign Up link (`/register`) - highlighted in primary color

### 7. Components Created
- `src/components/SearchBar.astro` - Centered pill-shaped search bar
  - Max width container centered on page
  - Rounded full input with search icon button
  - Links to `/search` (placeholder)

### 8. Design System & Styling

**Global CSS (`src/styles/globals.css`):**
- Premium palette: Snow Base background, Indigo primary, Orange accent
- Fonts: Space Grotesk (headlines), Inter (body)
- Custom utilities: `.glass`, `.premium-card`, `.btn-primary`
- Animations: float, shimmer, particle-rise, marquee-scroll
- Background mesh gradient

**Material Symbols:** Google Material Symbols Outlined font loaded

**Color Scheme:**
- Primary: `#4F46E5` (Indigo-600)
- Accent: `#F97316` (Orange-500)
- Background: `#F8FAFC` (Snow Base)
- Surface: `#FFFFFF`
- Border: `#E2E8F0`

---

## Build Verification
All changes verified with `npm run build` - successful builds after each major change.

**Final build output:**
```
3 page(s) built in 1.62s
- /index.html
- /login/index.html
- /register/index.html
```

---

## Project Structure (Final)
```
web-app/
├── src/
│   ├── components/
│   │   ├── pages/
│   │   │   └── HomePage.tsx
│   │   ├── SearchBar.astro
│   │   └── TopAppBar.astro
│   ├── layouts/
│   │   ├── BareLayout.astro
│   │   ├── ClientLayout.tsx
│   │   └── Layout.astro
│   ├── pages/
│   │   ├── index.astro
│   │   ├── login.astro
│   │   └── register.astro
│   ├── styles/
│   │   └── globals.css
│   └── utils/
├── public/
│   └── images/
│       ├── logo.png
│       └── logo-full.png
└── assets/
    └── images/
        ├── logo.png
        └── logo-full.jpeg
```

---

## Current State
- **Homepage:** Clean dashboard with hero, bio, CTA buttons, analytics, announcement card
- **Navbar:** Logo left, nav center, actions right, search below
- **Mobile:** Hamburger menu with animated dropdown
- **Login/Register:** 3-role selection with conditional forms
- **Build:** Passes successfully, 3 pages generated
- **Old UI:** Completely removed (sidebar, bottom nav, floating button, old pages)

---

## Notes
- Logo already has transparent background (PNG format)
- All links currently point to `/` (placeholder) except login/register
- Search functionality is frontend-only (no backend)
- Form submissions are not connected to backend
- Analytics data is hardcoded mock data
