<div align="center">

# ✅ ApprovalFlow

**Submit, review and track approval requests in one place.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Open_App-2f5bea?style=for-the-badge)](https://employee-management-system-t7z1.netlify.app/)

![React](https://img.shields.io/badge/React-20232A?logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-6DB33F?logo=springboot&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)
![Netlify](https://img.shields.io/badge/Netlify-00C7B7?logo=netlify&logoColor=white)

</div>

---

## ✨ Features

- 🔐 User registration and login
- 📝 Create requests, save drafts and submit them
- 👥 Separate views for User, Reviewer and Admin
- 📊 Dashboard with request counts by status
- 🔎 Filter requests by status, priority and category
- ⏱️ Due time (SLA) shown for each request

## 🔄 Workflow

```mermaid
flowchart LR
    A[Draft] -->|Submit| B[Pending]
    B --> C[Approved]
    B --> D[Rejected]
```

## 👤 Roles

| Role | What they do |
|------|--------------|
| **User** | Creates and tracks their own requests |
| **Reviewer** | Reviews requests and approves or rejects them |
| **Admin** | Sees all requests and users |

## 🛠️ Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React, Vite |
| Backend | Spring Boot |
| Database | MongoDB Atlas |
| Hosting | Netlify (frontend) |

## 🚀 Run Locally

```bash
git clone https://github.com/jhansigadiraju2006/Employee_Management_System.git
cd Employee_Management_System/6_Approval_Workflow_Frontend/approval-workflow-react
npm install
npm run dev
```

Open http://localhost:5173. The backend must also be running.

---

<div align="center">

Made by **Jhansi Gadiraju**

</div>
