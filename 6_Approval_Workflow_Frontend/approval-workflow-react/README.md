# Approval Workflow - React Frontend

React 19 + Vite + React Router + Axios frontend for the Approval Workflow Spring Boot API
(HttpOnly `accessToken` cookie + `XSRF-TOKEN` / `X-XSRF-TOKEN` CSRF).

## Run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build -> dist/
```

## Backend URL
`.env` points the Vite `/api` proxy at the Render-hosted backend (`API_TARGET`).
To use the backend on your laptop instead, create `.env.local`:
```
API_TARGET=http://localhost:8080
```
then restart `npm run dev`.

## Sample logins (password `Password@123`)
admin@approvalflow.test (ADMIN), ravi.reviewer@approvalflow.test (REVIEWER), asha@approvalflow.test (USER)
