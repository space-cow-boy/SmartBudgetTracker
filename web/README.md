# SmartBudgetTracker Web App

The new local-first app lives here. It is a working first slice of the budget tracker, not the old Firebase app and not yet a production-ready multi-user service.

## What works

- Add income and expenses with amount, category, date, and an optional note.
- Assign expenses to Growth, Stability, Essentials, or Rewards.
- Calculate the 25/15/50/10 monthly targets from income entered for the current month.
- See spending against each target and review or delete recent entries.
- Store entries in PostgreSQL through Prisma. The database is local to Docker Compose.

The app currently uses one local development profile without a sign-in screen. API routes use that local profile, so do not expose this mode on a public network. Better Auth is installed and its schema exists, but account registration, login, and per-account authorization are not wired into the ledger yet.

## Stack

- Next.js App Router, React, and TypeScript
- PostgreSQL 17 in Docker Compose
- Prisma 7 for schema and migrations
- Better Auth foundation for a later authenticated milestone
- Docker for a portable local runtime

## Run locally

Requires Docker Desktop with the Linux container engine.

```bash
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000). Compose starts the web app and database, applies migrations, then serves the dashboard. Stop the containers with `Ctrl+C` in the foreground, or run `docker compose down` from another terminal. The database volume remains on disk; `docker compose down -v` removes it.

AWS is optional. You do not need an AWS account to build or use this local version.

## Next implementation steps

1. Add registration, sign-in, and session-based ownership checks to every ledger route.
2. Let each user adjust allocation percentages and create/edit entries.
3. Add the five-month emergency runway gauge and seven-day wishlist.
4. Add deployment configuration after local behavior and security are ready.

## Local configuration

`compose.yaml` contains local-only credentials to make first run straightforward. Replace them with unique secrets and managed credentials before any shared or production deployment. The legacy Firebase app remains at the repository root for reference.
