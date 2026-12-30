# Campus Connect

A premium university community platform starter built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, Lucide and Supabase.

## Current delivery

**Phase 1 — Architecture foundation**
- Next.js App Router + TypeScript project structure
- Tailwind CSS v4 setup
- Supabase browser/server client foundations
- Session-refresh middleware foundation
- Environment variable template

**Phase 2 — Landing page**
- Responsive navigation and mobile menu
- Custom Campus Connect visual identity
- Hero dashboard preview
- Feature highlights, events, communities and career section
- Theme preview toggle (landing-page styling)
- Interactive email capture confirmation (demo-only; not stored)

The homepage uses clearly illustrative demo content. Authentication, live database operations and the internal app routes are not yet implemented.

## Requirements

- Node.js 20.9+
- npm
- Supabase project (needed in later phases)

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

The landing page can run without Supabase environment variables. Supabase clients throw a clear configuration error if invoked before credentials are supplied.

## Supabase setup (for upcoming phases)

1. Create a project at https://supabase.com.
2. In Project Settings → API, copy the Project URL and anon/public key.
3. Add them to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR_SUPABASE_ANON_KEY
```

Never expose a Supabase service-role key in browser code or commit secrets to Git.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Import the repository in Vercel.
3. Set the two environment variables in Vercel Project Settings → Environment Variables.
4. Deploy. Use the default Next.js build settings.

## Planned architecture

```text
src/
  app/
    (auth)/                 # sign-in, sign-up, password recovery
    (platform)/             # authenticated student experience
    admin/                  # protected admin area
    api/                    # route handlers where required
    layout.tsx
    page.tsx                # public landing page
  components/
    ui/                     # reusable primitives
    layout/                 # navigation, sidebar, footer
    shared/                 # cards, forms, feedback states
  lib/
    supabase/               # browser/server clients
    auth/                   # session and role helpers
    validations/            # Zod schemas
  types/
  middleware.ts

supabase/
  migrations/                # versioned SQL migrations
```

## Implementation roadmap

1. Architecture and design system — foundation included.
2. Landing page and responsive navigation — included.
3. Authentication and database configuration — next.
4. Student dashboard and profiles.
5. Community feed.
6. Events and club management.
7. Career and opportunities.
8. Admin dashboard and role permissions.
9. Testing, security and performance.
10. Production deployment.

## Important

This is a foundation, not yet a production-ready full-stack platform. Do not publish it as a live university service until authentication, database schema, Row Level Security policies, moderation, testing and operational configuration are implemented.
