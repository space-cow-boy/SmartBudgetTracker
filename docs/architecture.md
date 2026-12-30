# SmartBudgetTracker Architecture

> **Implementation status (December 2026):** The local Next.js/PostgreSQL app is running. The landing page is at `/`, and the first ledger slice is at `/dashboard`: income and expense entry, delete, and 25/15/50/10 bucket totals. The current API uses one local development profile. Sign-in and per-user ownership enforcement remain required before a shared or public deployment.

## Goals

- Build a dependable personal budgeting web app that can grow without requiring a cloud account to run.
- Keep financial calculations deterministic and testable in application code.
- Keep user data isolated and protect it at the server and database boundaries.
- Make deployment portable. AWS is an optional target, not a prerequisite.
- Treat budgeting ratios and projections as user-configurable educational tools, not financial advice.

## Proposed stack

| Area | Choice | Reason |
| --- | --- | --- |
| Language | TypeScript | One typed language across UI and server code; easier refactoring as features grow. |
| Web application | Next.js 15 App Router (maintenance LTS) | UI, server-rendered pages, and same-origin API endpoints in one deployable app. |
| Database | PostgreSQL | Relational constraints and transactions fit users, accounts, transactions, categories, and budgets. |
| Data access | Prisma ORM and migrations | Typed queries and versioned schema changes. |
| Authentication | Better Auth | Application-owned email/password and database-backed sessions. |
| Local environment | Docker Compose with Next.js and PostgreSQL | Reproducible full stack without a paid cloud service or host-specific compiler setup. |
| Deployment | Container image | Run locally or on a hosting provider; AWS ECS/Fargate is one optional destination. |

The implementation uses the versions pinned in `web/package-lock.json` so local installs stay reproducible.

## System view

```mermaid
flowchart LR
  U[Browser] -->|HTTPS| W[Next.js web app]
  W -->|Server-side domain services| D[(PostgreSQL)]
  W -->|Optional email or reminder provider| N[Notification adapter]
  W -. optional container deployment .-> C[Container host]
  C -. AWS option .-> A[ECS with Fargate]
  A --> R[(Managed PostgreSQL / RDS)]
```

In local development, Docker Compose runs PostgreSQL and the Next.js app runs on the developer machine. Production can use a managed PostgreSQL service and a container host. The app must not depend on AWS-specific APIs for its core behavior.

## Application boundaries

Start as a modular monolith. Keep these modules separate in code while shipping one application:

- **Identity and access**: sign-in, sessions, ownership checks, and account lifecycle.
- **Ledger**: income and expense transactions, categories, validation, and history.
- **Planning**: monthly plans, allocation presets, and category limits.
- **Insights**: totals, runway, charts, and projection calculations derived from ledger data.
- **Reminders**: wishlist timers and notification scheduling behind an adapter.

The browser calls same-origin server endpoints. Server-side domain services validate requests, enforce ownership, perform database operations, and return only the data needed by the page. UI components should not connect directly to PostgreSQL.

## Initial data model

Every user-owned record includes an owner key and timestamps where appropriate. The exact Prisma schema will be finalized during implementation.

- **User**: identity-provider subject, normalized email when available, created time.
- **Wallet**: user-owned cash or planning account; supports optional balance tracking without bank linking. (The Better Auth `Account` table stores authentication provider credentials and is separate.)
- **Category**: user-owned label, kind (income/expense), and optional planning bucket.
- **Transaction**: account, category, amount in integer minor units, currency code, date, type, description, and created/updated times.
- **BudgetPlan**: user, month, currency, and chosen allocation preset or custom targets.
- **BudgetTarget**: plan, category or bucket, and target amount or percentage.
- **WishlistItem**: user, title, estimated cost, created time, and review-after time.

Store money as integer minor units (for example paise) with an explicit currency code. Do not use floating point for persisted financial amounts. Use database transactions for operations that update multiple related records.

The 25/15/50/10 split is a default planning template only. Users can change it, and the UI explains that it is not universally suitable. Investment growth projections must show assumptions and hypothetical outcomes without implying guaranteed returns.

## Security and privacy

- Authenticate users and verify record ownership in every server-side read and write.
- Use parameterized ORM queries, schema validation, and least-privilege database credentials.
- Keep secrets and connection strings in environment variables; commit only `.env.example` with placeholders.
- Use secure, HTTP-only, same-site session cookies and HTTPS in production.
- Add rate limits to authentication and sensitive write endpoints before public launch.
- Avoid collecting bank credentials or connecting to financial institutions in the initial scope.
- Define retention, account deletion, backup, and restore behavior before handling real users.
- Add automated tests for cross-user access denial and money calculations.

## Local and optional cloud deployment

### Local-first path

1. Run the Next.js app and PostgreSQL with Docker Compose.
2. Compose supplies local-only environment values; production uses managed secrets.
3. The app generates Prisma Client and applies committed database migrations at startup.
4. Run the same container image in a local production-mode check before deployment.

No AWS account is needed to build, run, or demonstrate the application locally.

### Optional AWS path

If desired, deploy the app container to ECS on Fargate and use RDS for PostgreSQL. Store secrets in a managed secret store, terminate HTTPS at a load balancer, and send logs to CloudWatch. Confirm current pricing and configure billing alerts before creating resources. The app should also remain deployable on another container host by changing configuration, not application logic.

## Delivery sequence

1. Scaffold the app, local database, environment template, and migrations. **Done.**
2. Add the first local ledger and monthly bucket summary. **Done for one local development profile; sign-in and ownership enforcement remain.**
3. Add account lifecycle, authenticated transaction CRUD, categories, monthly navigation, and charts.
4. Add configurable allocation plans, emergency-fund runway, and wishlist timer.
5. Add security/access tests, accessibility, documentation, and demo data.
6. Add optional container deployment and cloud observability.

## Decisions to revisit

- Keep application ownership checks independent of Better Auth so a future identity provider change does not move authorization out of the data layer.
- Decide supported currencies and whether users can create multiple accounts.
- Set a target hosting provider only when preparing an actual deployment.
- Evaluate notification delivery and recurring-charge detection after core ledger behavior is stable.
