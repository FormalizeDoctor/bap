# bap<span style="color:#208C8F">.</span> Platform Overview

## What this platform is
bap<span style="color:#208C8F">.</span> (Bursary Application Platform) is a web app for managing bursary programs end to end. It provides a public-facing experience for applicants to discover and apply for bursaries and a structured workspace for funders to publish, review, and award bursaries with clear audit trails.

## Primary users
- Funders: create bursaries, review applications, and track decisions.
- Applicants: browse bursaries, submit applications, and monitor status updates.

## Tech stack
- Next.js 13 (Pages Router) for routing and rendering.
- React 18 for UI components.
- SCSS (Sass) + CSS Modules for styling and theme tokens.
- Framer Motion for animation and motion effects.
- Supabase JS client for authentication (OAuth) and session handling.

## Libraries / plugins and how they are used
- `@supabase/supabase-js`: OAuth sign-in and session retrieval in `lib/supabaseClient.js` and `pages/auth/*.js`.
- `framer-motion`: page animations and staggered reveals in `pages/index.js` and `pages/features.js`.
- `lucide-react`: icon set for OAuth buttons in `pages/auth/sign-in.js` and `pages/auth/sign-up.js`.
- `normalize.css`: CSS reset loaded in `pages/_app.js`.
- `sass`: SCSS compilation for `styles/*.scss`.

## Project structure (what lives where)
- `pages/`: Next.js routes (home, features, bursaries, contact, auth).
- `components/`: shared UI pieces such as `NavBar`, `FeatureList`, `ShowcaseCarousel`, and `ScrollManager`.
- `hooks/`: reusable UI logic (theme toggling, parallax helpers, scroll restoration).
- `lib/`: client utilities (Supabase client config).
- `styles/`: theme tokens, global styles, and page-level SCSS modules.
- `datafile.json`: sample data used to render the bursary listing page.
- `.env.example`: environment variables required for Supabase auth.

## Key UI/UX building blocks
- `components/NavBar.js`: responsive primary navigation with light/dark theme toggle.
- `components/ShowcaseCarousel.js`: rotating media backdrops for feature storytelling.
- `components/FeatureList.js`: structured, reusable lists for feature and workflow content.
- `components/ScrollManager.js`: custom scroll restoration and a route-change loader.
- `pages/_app.js`: global styles and a dynamic background color tied to scroll + theme.

## Data model (sample data)
The app currently ships with a static JSON dataset in `datafile.json`, which models the core domain:
- `profiles`: users (funders and applicants).
- `bursaries`: bursary listings, deadlines, and funder ownership.
- `applications`: applicant submissions with answers and scores.
- `documents`: attachments linked to applications (e.g., transcript, ID).
- `notifications`: event history (status updates, deadlines).
- `tags` + `bursary_tags`: categorization for filtering and reporting.

## Core flows / use case scenarios
1. Funder publishes a bursary
   - A funder creates a bursary with eligibility rules, deadlines, and required documents.
   - Applicants see it in the public listing (`/bursaries`).

2. Applicant applies and tracks status
   - An applicant browses a bursary, signs up, and submits an application.
   - They can return to view status updates and notifications as decisions move forward.

3. Funder reviews and decides
   - Funders review applications with scoring, comments, and decision states.
   - Decisions trigger notifications and updates for applicants.

4. Program reporting and insights
   - Tags and structured data enable reporting by category (e.g., STEM, rural, education).
   - Data can be exported or analyzed for equity and reach metrics.

## Authentication and configuration
- Supabase OAuth is wired for Google, Microsoft (Azure), and Facebook.
- Set the environment variables in `.env.example` to enable sign-in:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- If these values are missing, auth screens show a configuration warning and the client stays idle.

## Notes and extension points
- The bursary list currently reads from `datafile.json` via `getStaticProps`.
- To go production, replace the JSON read with Supabase queries or another API layer.
- The existing theme system (CSS variables + dark mode toggle) supports further branding work.
