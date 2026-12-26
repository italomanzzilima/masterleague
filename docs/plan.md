---
# Master League Project Plan

## Overview
Personal web application to record PES 2021 Master Leagues played using patches. Built with **Next.js**, **Shadcn UI**, **SQLite**, and **Drizzle ORM**.

### Key Features
- **Master League entity**: title, patch name, number of seasons, clubs (can be more than one), career status (ongoing/in progress/abandoned/finished), titles won
- **Image handling**: upload trophy images and club shields, stored locally in optimized format (WebP/AVIF)
- **UI**: modern home page with project introduction, dashboard for managing Master Leagues
- **No authentication** or external APIs for now
- **Possible future deployment** to Vercel

---

## Project Phases

### Phase 1: Project Initialization
- Create Next.js project with TypeScript and Tailwind CSS(done)
- Install Shadcn UI components(done)
- Set up SQLite database with Drizzle ORM(done)
- Organize project structure(done)

### Phase 2: Database Schema
- master_league table: id, title, patch_name, career_status (done)
- season table: id, year, master_league_id (FK) (done)
- club table: id, name, shield_path, master_league_id (FK) (done)
- trophy table: id, name, year, image_path, master_league_id (FK) (done)
- Add migrations and run schema (done)

### Phase 3: API Routes & Data Access
- Master League operations: create, read, update, delete (done)
- Season operations per master league (done)
- Club operations per master league (done)
- Trophy operations per master league (done)
- Centralized data-access layer (done)

### Phase 4: User Interface & Dashboard
- **Home page**: modern intro with project overview, navigation to dashboard (done)
- **Dashboard**: list of Master Leagues with cards showing title, patch, status, quick actions (done)
- **League detail page**: show seasons, clubs, trophies with image thumbnails
- Use Shadcn UI components consistently with skeleton loading and error states

### Phase 5: Image Handling
- Upload club shield images → `public/uploads/club_shields/`
- Upload trophy images → `public/uploads/trophies/`
- Optimize images using sharp (WebP/AVIF format, resize to web-friendly dimensions)
- Use Next.js Image component for optimized delivery
- Display thumbnails in UI

### Phase 6: Testing & Refinement
- Manual testing of all CRUD operations
- Verify image uploads and displays
- Check responsive design on mobile/desktop

### Phase 7: Deployment Preparation
- Configure vercel.json for deployment
- Note: SQLite will be reset each deployment (acceptable for preview)
- Plan for future migration to serverless-compatible SQLite or external database

---

## Engineering Guidelines & Rules

### Components & Architecture
- Always prefer shadcn/ui components whenever suitable.
- Create custom components only when shadcn/ui cannot fulfill the requirements.
- Keep all `page.tsx` files as Server Components.
- Prefer Server Components by default.
- Use Client Components only for interactions, hooks, or browser APIs.
- Place "use client" as close as possible to interactive components.
- Break complex components into smaller, focused components.
- Extract reusable components when appropriate.
- Prefer composition and avoid unnecessary abstractions.

### Database & Data Fetching
- Perform all database operations on the server.
- Never expose database credentials to the client.
- Centralize database queries in a dedicated data-access layer.
- Fetch data directly in Server Components when appropriate.
- Use Server Actions for mutations and form submissions where suitable.
- Validate all mutation inputs on the server using Zod.
- Verify authentication and authorization for protected operations.
- Revalidate cached data after mutations when necessary.
- Avoid unnecessary database queries and duplicate requests.

### Loading & Skeletons
- Provide skeleton loading states for asynchronously loaded UI.
- Always prefer shadcn/ui Skeleton.
- Use `loading.tsx` for route-level loading states.
- Use Suspense for independently loading sections.
- Match skeleton dimensions and structure to the final UI.
- Minimize layout shifts during loading.
- Create reusable skeleton components when appropriate.

### Forms & Validation
- Prefer shadcn/ui form components.
- Use Zod schemas for validation.
- Always validate inputs on the server.
- Show clear validation messages.
- Disable submission while a mutation is pending when appropriate.
- Provide success and failure feedback.

### TypeScript
- Enable TypeScript strict mode.
- Avoid `any` whenever possible.
- Define explicit types for shared data structures.
- Infer types from Zod schemas when appropriate.
- Keep types close to their usage unless shared.

### Error Handling
- Provide meaningful error states.
- Use `error.tsx` where appropriate.
- Use `not-found.tsx` for missing resources.
- Handle expected errors gracefully.
- Never expose sensitive server details to users.

### UI & Styling
- Use Tailwind CSS for styling.
- Follow shadcn/ui design conventions and theme tokens.
- Avoid hardcoded colors where theme tokens exist.
- Maintain consistent spacing, typography, and sizing.
- Ensure responsive layouts.
- Support dark mode when the project supports it.
- Prefer existing icons from the project's icon library.

### Accessibility
- Use semantic HTML.
- Provide accessible labels for interactive elements.
- Ensure keyboard navigation works.
- Preserve visible focus indicators.
- Use ARIA attributes where needed.
- Ensure adequate color contrast.

### Code Quality
- Keep components and functions focused.
- Avoid duplicated code.
- Use descriptive names.
- Remove unused imports and code.
- Follow existing project conventions.
- Avoid premature optimization.
- Run relevant linting, type checking, and tests after changes.

### Performance
- Minimize unnecessary Client Components.
- Avoid unnecessary re-renders.
- Use Next.js image and font optimization where appropriate.
- Consider caching for frequently accessed data.
- Use pagination for large datasets.
- Avoid loading unnecessary data.

### Project Structure
- Keep routes organized using Next.js conventions.
- Separate reusable UI, business logic, and data access.
- Keep route-specific components near their routes.
- Keep shared utilities and schemas in dedicated locations.
- Avoid circular dependencies.

---

## Development Steps (for future execution)

### 1. Initialize Next.js Project
```bash
npx create-next-app@latest masterleague --typescript --tailwind --eslint
```

### 2. Install Shadcn UI
```bash
npx shadcn-ui@latest init
npx shadcn-ui@latest add button card dialog form table tabs skeleton
```

### 3. Install Drizzle ORM & Dependencies
```bash
npm install drizzle-orm sqlite3 zod
npm install -D drizzle-kit
```

### 4. Set Up Drizzle Schema
- Create `src/lib/db.ts` with SQLite client
- Define table schemas in `src/schema/`
- Run `drizzle-kit generate` to create migrations
- Run migrations against SQLite

### 5. Create Folder Structure
```bash
mkdir public/uploads/club_shields
mkdir public/uploads/trophies
```

### 6. Set Up Tailwind CSS for Shadcn UI
- Customize `tailwind.config.js` colors for modern aesthetic
- Ensure Shadcn UI components integrate properly

---

## Data Model Summary

| Table | Key Fields |
|-------|-----------|
| `master_league` | id, title, patch_name, career_status |
| `season` | id, year, master_league_id |
| `club` | id, name, shield_path, master_league_id |
| `trophy` | id, name, year, image_path, master_league_id |

**Career status options**: ongoing, in progress, abandoned, finished

**Title format example**:
- Campeonato Paranaense 2027
- Campeonato Brasileiro Serie D 2028

---

## Image Handling Details

### Upload
- Accept: WebP, AVIF, JPEG, PNG
- Optimize with sharp: resize to max 800px width, convert to WebP/AVIF
- Store in respective folders:
  - `public/uploads/club_shields/[filename]`
  - `public/uploads/trophies/[filename]`

### Display
- Use Next.js `<Image />` component with `src` pointing to `/uploads/...`
- Set `width` and `height` props for proper aspect ratio
- Fallback placeholder for missing images

---

## Next Steps (After Plan Approval)
1. Execute Phase 1: Project Initialization
2. Execute Phase 2: Database Schema setup
3. Continue through subsequent phases

---
*Plan updated: December 25, 2026*