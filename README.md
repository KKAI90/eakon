# エアコン修理センター — Booking + Ops MVP

Next.js app (App Router) with two surfaces sharing one Postgres database:

- `/` — customer landing page + multi-step booking form (`/booking`)
- `/admin` — internal ops dashboard: bookings list with auto-assign suggestions, and a per-technician calendar

## Stack

- Next.js 16 (App Router) + TypeScript + Tailwind v4
- Prisma + PostgreSQL (local dev via Docker; production target is Vercel Marketplace/Neon)
- Japan postal-code lookup via the free `zipcloud` API

## Local setup

```bash
docker compose up -d      # starts local Postgres (see docker-compose.yml)
npm run db:migrate         # applies prisma/schema.prisma, prompts for a migration name on first run
npm run db:seed            # seeds 5 areas + 10 technicians + ~10 days of availability
npm run dev                 # http://localhost:3000
```

- `npm run db:studio` — browse the database with Prisma Studio
- Admin dashboard: [http://localhost:3000/admin](http://localhost:3000/admin) — **no auth yet**, add a gate (e.g. Clerk) before deploying publicly

## Data model (`prisma/schema.prisma`)

`Area` (postal-code prefix) → `Technician` (skills, area) → `TechnicianAvailability` (open slots) ← `Booking` ← `Customer`.

## Auto-assign logic (`src/lib/assignment.ts`)

When staff click "Đề xuất KTV" on a new booking, the system scores every technician with a free slot covering the requested window:

- +50 same service area as the customer
- +30 skill matches the requested service type
- −5 per job already assigned that week (load balancing)

Top 3 ranked candidates are shown; staff confirm one (semi-automatic — no fully unattended assignment yet, by design for the MVP).

## Not yet wired (deliberately out of scope for this MVP)

- Admin authentication
- LINE Messaging API / SMS / email notifications (booking confirmation currently only shows on-screen)
- Photo upload to blob storage
- Route/distance optimization beyond area matching
- Production Postgres provisioning (Vercel Marketplace/Neon) + deployment
