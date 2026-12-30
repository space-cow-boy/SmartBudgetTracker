# SmartBudgetTracker

A browser-based personal expense tracker. The current version uses Firebase Authentication, Cloud Firestore, and Chart.js. The next version is being planned as a local-first, cloud-ready rebuild; see the [architecture proposal](docs/architecture.md).

> **Project status:** The Firebase app described below is the current implementation. The TypeScript, Next.js, PostgreSQL, and Docker architecture is a proposal and has not been implemented yet. AWS is an optional deployment target, not a requirement for building or running the planned app locally.

## Current app features

- Sign up and sign in with email and password
- Add expenses with a date, category, amount, and optional note
- View expenses saved to Firestore for the signed-in account
- Delete all expenses for the signed-in account
- View expense totals by category in a pie chart
- Switch between dark and light themes

The current app does not yet support editing individual expenses, budgets, income tracking, or the planned 25/15/50/10 allocation features.

## Current app stack

- HTML, CSS, and browser JavaScript modules
- Firebase Authentication and Cloud Firestore (Firebase JavaScript SDK 10.1.0)
- Chart.js loaded from jsDelivr
- Firebase Hosting configuration in `firebase.json`

## Run the current app locally

### Requirements

- A modern browser with internet access
- A Firebase project with Email/Password sign-in enabled and a Firestore database created
- Python 3 or another static web server

### Steps

1. Clone the repository:

   ```bash
   git clone https://github.com/space-cow-boy/SmartBudgetTracker.git
   cd SmartBudgetTracker
   ```

2. In the Firebase console, enable **Authentication → Email/Password** and create a **Cloud Firestore** database.
3. Set the Firebase web app configuration in `fbconfig.js` to the configuration for your Firebase project.
4. Start a local static server from the project directory:

   ```bash
   python -m http.server 8000
   ```

5. Open [http://localhost:8000](http://localhost:8000). Create an account or sign in to reach the dashboard.

The app imports Firebase modules from Google's CDN and loads Chart.js from jsDelivr, so those services must be reachable from the browser.

## Current Firebase data and access

Expense documents are stored in the `expenses` collection with these fields:

| Field | Description |
| --- | --- |
| `userId` | Firebase Authentication user ID |
| `date` | Expense date from the form |
| `category` | User-entered category |
| `amount` | Expense amount |
| `note` | Optional note |

Configure and test Firestore Security Rules in the Firebase console so users can only read and change their own documents. This repository does not include Firestore rules; client-side filtering alone does not enforce access control.

## Optional Firebase Hosting deployment for the current app

The included `firebase.json` uses the project selected in `.firebaserc` (`smartbudgettracker-4b915`). After installing the Firebase CLI and signing in, deploy from the repository directory:

```bash
firebase deploy --only hosting
```

Confirm the selected Firebase project and its Firestore rules before deploying.

## Planned architecture

The proposed rebuild uses TypeScript, Next.js, PostgreSQL, Prisma, and Docker Compose. It is designed to run locally without an AWS account. If cloud deployment is useful later, the same container can be deployed to AWS ECS with Fargate and a managed PostgreSQL database. See [docs/architecture.md](docs/architecture.md) for the system diagram, data model, security plan, and delivery sequence.
