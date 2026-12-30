# SmartBudgetTracker

A browser-based expense tracker built with Firebase Authentication, Cloud Firestore, and Chart.js. Sign in, record expenses by date and category, review your expense list, and see a category breakdown.

## Features

- Sign up and sign in with email and password
- Add expenses with a date, category, amount, and optional note
- View expenses saved to Firestore for the signed-in account
- Delete all expenses for the signed-in account
- View expense totals by category in a pie chart
- Switch between dark and light themes

## Tech stack

- HTML, CSS, and browser JavaScript modules
- Firebase Authentication and Cloud Firestore (Firebase JavaScript SDK 10.1.0)
- Chart.js, loaded from jsDelivr
- Firebase Hosting configuration in `firebase.json`

## Requirements

- A modern browser with internet access
- A Firebase project with Email/Password sign-in enabled and a Firestore database created
- Python 3 for the simple local server below, or another static web server

## Run locally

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

5. Open [http://localhost:8000](http://localhost:8000) in your browser. Create an account or sign in to reach the dashboard.

The app imports Firebase modules from Google's CDN and loads Chart.js from jsDelivr, so these services must be reachable from the browser.

## Firebase data and access

Expense documents are stored in the `expenses` collection with these fields:

| Field | Description |
| --- | --- |
| `userId` | Firebase Authentication user ID |
| `date` | Expense date from the form |
| `category` | User-entered category |
| `amount` | Expense amount |
| `note` | Optional note |

The client queries expenses by the signed-in user's ID. Configure and test Firestore Security Rules in the Firebase console so users can only read and change their own documents. This repository does not include Firestore rules; client-side filtering alone does not enforce access control.

## Deploy with Firebase Hosting (optional)

The included `firebase.json` uses the project selected in `.firebaserc` (`smartbudgettracker-4b915`). After installing the Firebase CLI and signing in, deploy from the repository directory:

```bash
firebase deploy --only hosting
```

Confirm the selected Firebase project and its Firestore rules before deploying.
