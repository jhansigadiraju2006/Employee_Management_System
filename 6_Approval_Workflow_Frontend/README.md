# Approval Workflow API

A REST API for submitting, reviewing and approving requests, built with **Spring Boot 3.5.7**, **Java 21**, **MongoDB**, **Spring Security**, **JJWT 0.12.6** and **springdoc OpenAPI**.

Authentication uses a JWT stored in an **HttpOnly cookie**, with **CSRF protection** enabled.

## Live Demo

| What | Link |
|------|------|
| Frontend (Netlify) | https://employee-management-system-t7z1.netlify.app |
| Backend API (Render) | https://approval-workflow-api-jhansi.onrender.com |
| Swagger UI | https://approval-workflow-api-jhansi.onrender.com/swagger-ui/index.html |

> The server runs on Render's free tier, so the first request after a period of inactivity can take 30 to 60 seconds.

## Demo Logins

Open the [live frontend](https://employee-management-system-t7z1.netlify.app) and click one of the sample account buttons on the login page, or type the details yourself. The password for every account is `Password@123`.

| Email | Role | What you can try |
|-------|------|------------------|
| admin@approvalflow.test | ADMIN | Manage users, assign reviewers, close and archive requests |
| ravi.reviewer@approvalflow.test | REVIEWER | Approve, reject and escalate requests |
| meena.reviewer@approvalflow.test | REVIEWER | Approve, reject and escalate requests |
| asha@approvalflow.test | USER | Create, submit and track your own requests |
| karthik@approvalflow.test | USER | Create, submit and track your own requests |
| divya@approvalflow.test | USER | Create, submit and track your own requests |

You can also register your own account. New accounts always get the `USER` role.

> **Note:** The backend runs on Render's free tier and sleeps when idle, so the first request can take 30 to 60 seconds. If you see "Cannot reach the server", wait a minute and try again. Sessions last 1 hour, after which you log in again.

## Features

- Register and log in with a JWT in an HttpOnly cookie (`accessToken`)
- CSRF protection with an `XSRF-TOKEN` cookie and `X-XSRF-TOKEN` header
- Three roles: `ADMIN`, `REVIEWER`, `USER`
- Request workflow: draft, submit, assign, approve or reject, escalate, close, archive
- 3-day SLA on every submitted request, with escalation after the due date
- Search and filter requests with pagination
- Full history of every action stored inside each request
- Soft delete for draft requests
- Validation and consistent JSON error responses
- Interactive API docs with Swagger UI

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Language | Java 21 |
| Framework | Spring Boot 3.5.7 |
| Security | Spring Security, JJWT 0.12.6, BCrypt |
| Database | MongoDB (`approval_flow_db`) |
| API docs | springdoc OpenAPI |
| Build | Maven |
| Deployment | Docker, Render |

## Authentication

1. Call `GET /api/auth/csrf`. This sets a readable `XSRF-TOKEN` cookie and returns the same token.
2. Log in with `POST /api/auth/login`. The server sets the JWT in an **HttpOnly** `accessToken` cookie, so JavaScript cannot read it.
3. Send the `X-XSRF-TOKEN` header, with the token value, on every `POST`, `PUT`, `PATCH` and `DELETE` request.
4. Browsers send the `accessToken` cookie automatically on later requests.
5. `POST /api/auth/logout` clears the cookie.

In Swagger UI, call `GET /api/auth/csrf` once first. Swagger then sends the CSRF header for you.

Tokens expire after 1 hour by default (`JWT_EXPIRATION_MS`).

## Roles

| Role | Can do |
|------|--------|
| `USER` | Create, edit, submit and delete own draft requests. View only own requests. |
| `REVIEWER` | View requests, approve, reject and escalate. If a request is assigned to a reviewer, only that reviewer (or an admin) can decide it. |
| `ADMIN` | Everything: manage users, assign reviewers, close and archive requests. |

New accounts created through `/api/auth/register` always get the `USER` role.

## Workflow

```mermaid
flowchart LR
    A[Draft] -->|submit| B[Pending]
    B -->|after SLA due date| E[Escalated]
    B --> C[Approved]
    B --> D[Rejected]
    E --> C
    E --> D
    C -->|close| F[Closed]
    D -->|close| F
```

A request has one of these statuses: `DRAFT`, `PENDING`, `APPROVED`, `REJECTED`, `ESCALATED`, `CLOSED`.

## API Endpoints

Base URL: `https://approval-workflow-api-jhansi.onrender.com`

### Auth

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/auth/csrf` | Public | Get the CSRF token |
| POST | `/api/auth/register` | Public | Register a new `USER` |
| POST | `/api/auth/login` | Public | Log in and receive the `accessToken` cookie |
| POST | `/api/auth/logout` | Logged in | Clear the `accessToken` cookie |

### Users

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| GET | `/api/users/me` | Logged in | Get your own profile |
| GET | `/api/users?page=0&size=20` | ADMIN | List users (paginated) |
| GET | `/api/users/{id}` | ADMIN | Get one user |
| PUT | `/api/users/{id}` | ADMIN | Update a user's name and email |
| PATCH | `/api/users/{id}/active` | ADMIN | Activate or deactivate a user |

### Requests

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/requests` | Logged in | Create a request (starts as `DRAFT`) |
| GET | `/api/requests` | Logged in (USER sees own) | Search and filter requests, paginated |
| GET | `/api/requests/by-user/{userId}` | Own, REVIEWER, ADMIN | List requests created by a user |
| GET | `/api/requests/{id}` | Creator, REVIEWER, ADMIN | Get one request |
| PUT | `/api/requests/{id}` | Creator | Update a `DRAFT` request |
| POST | `/api/requests/{id}/submit` | Creator | Move `DRAFT` to `PENDING` and start the SLA |
| PATCH | `/api/requests/{id}/assign/{reviewerId}` | ADMIN | Assign a reviewer |
| POST | `/api/requests/{id}/approve` | REVIEWER, ADMIN | Approve a request |
| POST | `/api/requests/{id}/reject` | REVIEWER, ADMIN | Reject a request |
| POST | `/api/requests/{id}/escalate` | REVIEWER, ADMIN | Escalate after the SLA due date has passed |
| POST | `/api/requests/{id}/close` | ADMIN | Close an approved or rejected request |
| POST | `/api/requests/{id}/archive` | ADMIN | Archive a closed request |
| DELETE | `/api/requests/{id}` | Creator, ADMIN | Soft delete a `DRAFT` request |

**Query parameters for `GET /api/requests`:** `status`, `priority`, `category`, `createdByUserId`, `assignedReviewerId`, `page` (default `0`), `size` (default `20`).

**Allowed values:**

| Field | Values |
|-------|--------|
| `category` | `IT`, `HR`, `PROCUREMENT`, `FINANCE`, `GENERAL` |
| `priority` | `LOW`, `MEDIUM`, `HIGH`, `CRITICAL` |
| `status` | `DRAFT`, `PENDING`, `APPROVED`, `REJECTED`, `ESCALATED`, `CLOSED` |

## Request Examples

**Register** (`POST /api/auth/register`)

```json
{
  "name": "Jhansi Test",
  "email": "jhansi.test@example.com",
  "password": "Password@123"
}
```

Password must be 8 to 100 characters.

**Login** (`POST /api/auth/login`)

```json
{
  "email": "jhansi.test@example.com",
  "password": "Password@123"
}
```

**Create a request** (`POST /api/requests`)

```json
{
  "title": "Laptop replacement",
  "description": "My current laptop is 5 years old and keeps freezing.",
  "category": "IT",
  "priority": "HIGH"
}
```

`PUT /api/requests/{id}` takes the same body.

**Approve or reject** (`POST /api/requests/{id}/approve` or `/reject`). The body is optional:

```json
{
  "reason": "Budget is available."
}
```

**Update a user** (`PUT /api/users/{id}`)

```json
{
  "name": "Updated Name",
  "email": "updated@example.com"
}
```

**Activate or deactivate a user** (`PATCH /api/users/{id}/active`)

```json
{
  "active": false
}
```

## Response Format

Successful responses use a common wrapper:

```json
{
  "success": true,
  "message": "Login successful",
  "data": { }
}
```

## HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | Success |
| 201 | Created |
| 400 | Validation error or invalid state change |
| 401 | Not logged in, expired cookie, or wrong email or password |
| 403 | Wrong role, not the owner, inactive user, or bad CSRF token |
| 404 | Resource not found |
| 409 | Duplicate value (for example, email already registered) |

## Run Locally

**Requirements:** JDK 21+, Maven 3.9+, and Docker or a local MongoDB on port 27017.

```bash
# start MongoDB (skip if you already have one running)
docker compose up -d

# optional: import sample data into an empty approval_flow_db
mongoimport --uri="mongodb://localhost:27017/approval_flow_db" --collection=users    --jsonArray --file=sample-data/users.json
mongoimport --uri="mongodb://localhost:27017/approval_flow_db" --collection=requests --jsonArray --file=sample-data/requests.json

# start the API on port 8080
mvn spring-boot:run
```

Swagger UI is then available at http://localhost:8080/swagger-ui/index.html.

### Sample logins (local sample data only)

Every seeded user has the password `Password@123`.

| Email | Role |
|-------|------|
| admin@approvalflow.test | ADMIN |
| ravi.reviewer@approvalflow.test | REVIEWER |
| meena.reviewer@approvalflow.test | REVIEWER |
| asha@approvalflow.test | USER |
| karthik@approvalflow.test | USER |
| divya@approvalflow.test | USER |

The same accounts are available on the live deployment (see [Demo Logins](#demo-logins)).

## Frontend

The React frontend lives in [`6_Approval_Workflow_Frontend`](https://github.com/jhansigadiraju2006/Employee_Management_System/tree/main/6_Approval_Workflow_Frontend) and is deployed on Netlify.

The browser only talks to the frontend's own domain. A Netlify edge function forwards every `/api/*` call to the Render backend, so the HttpOnly `accessToken` cookie and the `XSRF-TOKEN` cookie stay first-party and no CORS setup is needed. When running locally, Vite's dev proxy does the same job.

To import the sample users into your own deployed database (one time only):

```bash
mongoimport --uri="YOUR_MONGODB_URI" --collection=users    --jsonArray --file=sample-data/users.json
mongoimport --uri="YOUR_MONGODB_URI" --collection=requests --jsonArray --file=sample-data/requests.json
```

## Environment Variables

| Variable | Default | Purpose |
|----------|---------|---------|
| `PORT` | `8080` | Server port |
| `MONGODB_URI` | `mongodb://localhost:27017/approval_flow_db` | MongoDB connection string |
| `JWT_SECRET` | local dev value | Base64 secret that decodes to at least 32 bytes. **Always set your own in production.** |
| `JWT_EXPIRATION_MS` | `3600000` | Token lifetime (1 hour) |
| `COOKIE_SECURE` | `false` | Set to `true` when served over HTTPS |

Generate a strong secret with:

```bash
openssl rand -base64 48
```

## Deployment

The project includes a `Dockerfile` (multi-stage Maven build, Java 21 JRE) and is deployed on Render as a Docker web service. Set `MONGODB_URI`, `JWT_SECRET` and `COOKIE_SECURE=true` in the Render environment settings. If you use MongoDB Atlas, allow Render's IP addresses under Network Access.

## Project Structure

```
src/main/java/com/example/approval
├── config       OpenAPI configuration
├── controller   AuthController, UserController, RequestController
├── dto          Request and response objects
├── exception    Custom exceptions and global error handler
├── mapper       Entity to DTO mapping
├── model        User, ApprovalRequest and enums
├── repository   MongoDB repositories
├── security     JWT, cookie and CSRF filters, security config
└── service      Business logic
```

Flow: `controller → service → repository → MongoDB`.

## Author

**Gadiraju Jhansi**
GitHub: [jhansigadiraju2006](https://github.com/jhansigadiraju2006)
