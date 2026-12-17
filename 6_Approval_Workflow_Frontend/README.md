# Approval Workflow (ApprovalFlow)

React · Vite · Spring Boot 3.5.7 · Java 21 · MongoDB · Spring Security · JJWT 0.12.6 · springdoc OpenAPI

## 🔗 Live Demo

| What | Link |
|------|------|
| Web app (Netlify) | [Open ApprovalFlow](https://employee-management-system-t7z1.netlify.app/) |
| API docs (Render) | [Open Swagger UI](https://employee-management-system-y9j6.onrender.com/swagger-ui/index.html) |

## Authentication

- `POST /api/auth/login` puts the JWT in an **HttpOnly cookie** named `accessToken`, so JavaScript cannot read it.
- **CSRF protection** is on. The server issues a readable `XSRF-TOKEN` cookie, and every `POST`, `PUT`, `PATCH` and `DELETE` must send it in the `X-XSRF-TOKEN` header.

MongoDB uses two collections, `users` and `requests`. SLA, decision, user snapshots and history are stored inside each request.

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

## Run Locally

### Backend

Requires JDK 21+, Maven 3.9+, and Docker or a local MongoDB on port 27017. Run these inside the backend folder.

```bash
docker compose up -d   # skip if MongoDB is already running

# import sample data once into an empty approval_flow_db
mongoimport --uri="mongodb://localhost:27017/approval_flow_db" --collection=users    --jsonArray --file=sample-data/users.json
mongoimport --uri="mongodb://localhost:27017/approval_flow_db" --collection=requests --jsonArray --file=sample-data/requests.json

mvn spring-boot:run
```

- API: http://localhost:8080
- Swagger UI: http://localhost:8080/swagger-ui/index.html
- OpenAPI JSON: http://localhost:8080/v3/api-docs

`COOKIE_SECURE=false` (default) is for local http only. Set `COOKIE_SECURE=true` behind HTTPS, and set a strong secret:

```bash
export JWT_SECRET="$(openssl rand -base64 48)"
```

### Frontend

```bash
cd 6_Approval_Workflow_Frontend/approval-workflow-react
npm install
npm run dev
```

Open http://localhost:5173.

## Sample Logins (local sample data)

Every seeded user has the password `Password@123`.

| Email | Role | Active |
|-------|------|--------|
| admin@approvalflow.test | ADMIN | yes |
| ravi.reviewer@approvalflow.test | REVIEWER | yes |
| meena.reviewer@approvalflow.test | REVIEWER | yes |
| asha@approvalflow.test | USER | yes |
| karthik@approvalflow.test | USER | yes |
| divya@approvalflow.test | USER | yes |
| suresh@approvalflow.test | USER | no (login returns 401) |

## Endpoints

| Method | Endpoint | Who | Purpose |
|--------|----------|-----|---------|
| GET | /api/auth/csrf | public | Get CSRF token |
| POST | /api/auth/register | public | Register a USER |
| POST | /api/auth/login | public | Log in |
| POST | /api/auth/logout | logged in | Log out |
| GET | /api/users/me | logged in | Own profile |
| GET | /api/users | ADMIN | List users |
| GET | /api/users/{id} | ADMIN | One user |
| PUT | /api/users/{id} | ADMIN | Update name/email |
| PATCH | /api/users/{id}/active | ADMIN | Activate/deactivate |
| POST | /api/requests | any | Create draft |
| GET | /api/requests | any (USER sees own) | Filter and paginate |
| GET | /api/requests/by-user/{userId} | own, REVIEWER, ADMIN | Requests by creator |
| GET | /api/requests/{id} | creator, REVIEWER, ADMIN | One request |
| PUT | /api/requests/{id} | creator | Update draft |
| POST | /api/requests/{id}/submit | creator | Draft to Pending |
| PATCH | /api/requests/{id}/assign/{reviewerId} | ADMIN | Assign reviewer |
| POST | /api/requests/{id}/approve | REVIEWER, ADMIN | Approve |
| POST | /api/requests/{id}/reject | REVIEWER, ADMIN | Reject |
| POST | /api/requests/{id}/escalate | REVIEWER, ADMIN | Escalate after SLA due date |
| POST | /api/requests/{id}/close | ADMIN | Close |
| POST | /api/requests/{id}/archive | ADMIN | Archive closed |
| DELETE | /api/requests/{id} | creator, ADMIN | Soft-delete draft |

## HTTP Status Codes

| Code | Meaning |
|------|---------|
| 400 | Validation error or invalid state |
| 401 | Missing or expired cookie, or wrong login |
| 403 | Wrong role, not the owner, or bad CSRF token |
| 404 | Not found |
| 409 | Duplicate value |

## Project Layers

`controller → service → repository → MongoDB`, with `dto`, `mapper`, `security`, `exception` and `model` packages.
