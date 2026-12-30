# SmartBudgetTracker

SmartBudgetTracker is a local-first personal budgeting app built around a four-bucket plan. Log income and expenses, see spending against monthly targets, and keep the app and database running on your own machine. AWS is an optional future deployment target; it is not needed to run the project.

## What you can do now

- Add and delete income and expense entries with a category, date, and optional note.
- Assign expenses to Growth, Stability, Essentials, or Rewards.
- See monthly bucket targets based on the 25/15/50/10 starting split and track spending against each target.
- Use a responsive landing page to explore the app and open the budget dashboard.
- Store budget entries in local PostgreSQL through Prisma.

## Stack

- Next.js App Router, React, and TypeScript
- PostgreSQL 17
- Prisma 7 and SQL migrations
- Better Auth foundation for the upcoming account and session milestone
- Docker Compose for the local app and database

## Run locally

Install Docker Desktop and use the Linux container engine. From `web/`, run:

```bash
docker compose up --build
```

Open [http://localhost:3000](http://localhost:3000) for the landing page, then select **Open your budget** to use the ledger at `/dashboard`.

Stop the foreground services with `Ctrl+C`, or run `docker compose down` from another terminal in `web/`. The database volume remains in place. `docker compose down -v` removes the local database data.

## Current scope and next steps

The ledger currently runs in a single local development workspace without account sign-in. Better Auth is installed and the database schema is ready for it, but registration, session-based ownership checks, and multi-user access are not wired into the ledger yet. Keep this version on your local machine until those access controls are implemented.

Next steps are account registration and login, configurable allocation targets, edit support, the emergency-fund runway gauge, and the seven-day wishlist timer. See [docs/architecture.md](docs/architecture.md) for the system design and longer-term delivery plan.

The 25/15/50/10 split is a planning starting point, not financial advice. Custom allocation settings, investment projections, and bank integrations are outside the current implementation.
