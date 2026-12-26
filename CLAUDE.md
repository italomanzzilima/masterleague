# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

The following commands are commonly used in this Next.js project:

- `npm run dev` — Start the development server with Next.js in Turbopack mode
- `npm run build` — Build the application for production
- `npm run start` — Start the production server
- `npm run lint` — Run ESLint to check for code issues

## Architecture & Structure

This is a **Next.js 16.5.3** project (app router) using TypeScript, Drizzle ORM with SQLite, shadcn-ui components, and Tailwind CSS v4.

### Key Directories

- **`src/app/`** — Next.js app router pages and API routes
  - `page.tsx` — Home page with cards for Leagues, Clubs, Seasons, Trophies
  - `master-leagues/route.ts` — CRUD API for master leagues (GET/POST, GET/PUT/DELETE by ID)
  - `seasons/route.ts` — CRUD API for seasons (GET/POST, GET/PUT/DELETE by ID)
  - `clubs/route.ts` — CRUD API for clubs (GET/POST, GET/PUT/DELETE by ID)
  - `trophies/route.ts` — CRUD API for trophies (GET/POST, GET/PUT/DELETE by ID)

- **`src/schema/index.ts`** — Drizzle ORM schema definitions
  - `master_league` — id, title, patch_name, career_status
  - `season` — id, year, master_league_id (FK)
  - `club` — id, name, shield_path, master_league_id (FK)
  - `trophy` — id, name, year, image_path, master_league_id (FK)

- **`src/lib/db.ts`** — Drizzle database instance configured for SQLite

- **`src/lib/utils.ts`** — Utility exports (currently just re-exports `cn` from class-variance-authority)

- **`src/components/`** — React components including Sidebar and UI components

- **`src/app/globals.css`** — Tailwind CSS v4 configuration with custom theme variables (light/dark mode)

### Data Flow

The app is a master league management system for PES 2021. The core entities have a hierarchical relationship:

```
master_league (1) — (N) season
master_league (1) — (N) club
master_league (1) — (N) trophy
```

API routes return JSON with `{ success: boolean, data: T }` or `{ success: boolean, error: string }` responses with appropriate HTTP status codes (200, 201, 400, 404, 500).

### Development

- Edit files in `src/app/` to modify pages and API endpoints
- Tailwind CSS v4 is configured in `src/app/globals.css` — use `cn` utility from `class-variance-authority` for class merging
- shadcn-ui components are available via the component registry
- Database migrations can be managed with `drizzle-kit`