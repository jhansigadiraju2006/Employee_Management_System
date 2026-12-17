# Approval Workflow – Frontend

A React web app for creating, submitting, reviewing and tracking approval requests. It has separate views for three roles: **User**, **Reviewer** and **Admin**.

## Live Links

| What | Link |
|------|------|
| Live application | https://employee-management-system-t7z1.netlify.app |
| Login page | https://employee-management-system-t7z1.netlify.app/login |
| Source code | [6_Approval_Workflow_Frontend](https://github.com/jhansigadiraju2006/Employee_Management_System/tree/main/6_Approval_Workflow_Frontend) |
| Full repository | [Employee_Management_System](https://github.com/jhansigadiraju2006/Employee_Management_System) |

> The server behind the app runs on a free tier and sleeps when idle, so the first request can take 30 to 60 seconds. If you see "Cannot reach the server", wait a minute and try again.

## Demo Logins

Open the [login page](https://employee-management-system-t7z1.netlify.app/login) and click a sample account button, or type the details yourself. The password for every account is `Password@123`.

| Email | Role | What you can try |
|-------|------|------------------|
| admin@approvalflow.test | Admin | Manage users, assign reviewers, close and archive requests |
| ravi.reviewer@approvalflow.test | Reviewer | Approve, reject and escalate requests |
| meena.reviewer@approvalflow.test | Reviewer | Approve, reject and escalate requests |
| asha@approvalflow.test | User | Create, submit and track your own requests |
| karthik@approvalflow.test | User | Create, submit and track your own requests |
| divya@approvalflow.test | User | Create, submit and track your own requests |

You can also create your own account on the [register page](https://employee-management-system-t7z1.netlify.app/register). New accounts are always **User** accounts.

Sessions last 1 hour, after which you log in again.

## Features

- Login and registration with form validation and clear error messages
- Role-based screens: each role sees different dashboards and actions
- Dashboard with request counts by status and a status bar chart
- Request list with filters (status, priority, category) and pagination
- Create, edit and submit requests (drafts)
- Request detail page with status, priority and SLA badges, decision details and full history
- Approve and reject with an optional note
- Escalate requests that pass the SLA due date
- Assign or reassign a reviewer (admin)
- Close and archive requests (admin)
- User management page: view users, edit details, activate or deactivate (admin)
- Automatic redirect to login when a session expires
- Loading spinners, toast messages and a friendly 404 page

## What Each Role Can Do

| Role | Dashboard shows | Actions |
|------|-----------------|---------|
| User | Your drafts and your own requests | Create, edit, submit and delete drafts |
| Reviewer | Requests waiting for your decision | Approve, reject, escalate |
| Admin | Escalated requests that need a decision | Assign reviewers, close, archive, manage users |

## Pages

| Route | Page | Access |
|-------|------|--------|
| `/login` | Login | Public |
| `/register` | Register | Public |
| `/` | Dashboard | Logged in |
| `/requests` | Request list with filters | Logged in |
| `/requests/new` | New request | User |
| `/requests/:id` | Request detail and actions | Logged in |
| `/requests/:id/edit` | Edit a draft | User |
| `/admin/users` | User management | Admin |

## Tech Stack

| Area | Technology |
|------|-----------|
| UI | React 19 |
| Routing | React Router 7 |
| HTTP client | Axios |
| Build tool | Vite |
| Styling | Plain CSS |
| Hosting | Netlify |

## How Login Works

- The app signs in with an **HttpOnly cookie**, so JavaScript never sees the token.
- Axios sends cookies with every call (`withCredentials`) and copies the `XSRF-TOKEN` cookie into the `X-XSRF-TOKEN` header on `POST`, `PUT`, `PATCH` and `DELETE` requests.
- All API calls go to the app's own `/api` path. On Netlify, an edge function forwards them to the server, and locally the Vite dev proxy does the same. This keeps cookies first-party and avoids CORS problems.

## Run Locally

**Requirements:** Node.js 18 or later and npm.

```bash
# 1. Clone the repository
git clone https://github.com/jhansigadiraju2006/Employee_Management_System.git

# 2. Go to the React app folder
cd Employee_Management_System/6_Approval_Workflow_Frontend/approval-workflow-react

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open http://localhost:5173.

The dev server forwards `/api` calls to the address in the `API_TARGET` variable in `.env`. To point it at your own API, change that value (or create a git-ignored `.env.local`):

```
API_TARGET=http://localhost:8080
```

## Build for Production

```bash
npm run build     # creates the dist folder
npm run preview   # serves the built app locally
```

## Deploy on Netlify

- **Base directory:** `6_Approval_Workflow_Frontend`
- **Build command:** `npm run build`
- **Publish directory:** `dist`
- The edge function in `netlify/edge-functions/api.js` forwards `/api/*` to the server, and `netlify.toml` sends every other path to `index.html` so page refreshes work.

## Project Structure

```
approval-workflow-react/src
├── api          Axios client and endpoint functions
├── auth         Auth context and route protection
├── components   Reusable UI (Layout, Modal, Toast, Badges, Pagination, ...)
├── hooks        useApi, useUrlFilters
├── pages        Login, Register, Dashboard, Requests, Request detail, Users, 404
├── utils        Helpers
├── App.jsx      Routes
└── main.jsx     Entry point
```

## Author

**Gadiraju Jhansi**
GitHub: [jhansigadiraju2006](https://github.com/jhansigadiraju2006)
