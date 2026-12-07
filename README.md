
<<<<<<< HEAD
<div align="center">
=======
A role-based leave management application for submitting, reviewing, and tracking employee leave requests.

Employees can request time off and monitor their balance and request status. Managers can review requests across the organization and approve or reject pending items.

## Contents

- [Features](#features)
- [Approval workflow](#approval-workflow)
- [Technology](#technology)
- [Project structure](#project-structure)
- [Local development](#local-development)
- [API reference](#api-reference)
- [Manager access](#manager-access)
- [Deployment](#deployment)
- [Security](#security)
>>>>>>> af97618 (docs: polish project README)

# 🏢 Leave Management System

<<<<<<< HEAD
### ✨ Smart • Simple • Seamless Leave Management

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=22&duration=3000&pause=1000&color=36BCF7&center=true&vCenter=true&width=650&lines=Manage+Leaves+Effortlessly;Employee+%26+Manager+Dashboard;Fast+Approval+Workflow;Built+with+MERN+Technologies" alt="Typing SVG" />
=======
| Role | Capabilities |
| --- | --- |
| Employee | Register and sign in; submit leave requests; view personal history, status, and available balance |
| Manager | View all employee requests and review details; approve or reject pending requests |

Requests are validated against the employee's available balance. Leave days are counted inclusively. Approving a request deducts its days from the balance; rejecting it does not.

## Approval workflow
>>>>>>> af97618 (docs: polish project README)

<br/>

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)

<<<<<<< HEAD
<br/>

![Status](https://img.shields.io/badge/Project-Active-success?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)
![Version](https://img.shields.io/badge/Version-1.0.0-purple?style=flat-square)
=======
New requests are saved as `PENDING` after date and balance validation. The manager's approval action checks the balance again before deducting the requested days.

## Technology

| Component | Technologies |
| --- | --- |
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcryptjs |
| Deployment configuration | Render Blueprint; MongoDB Atlas |
>>>>>>> af97618 (docs: polish project README)

</div>

---

## 🌟 About The Project

**Leave Management System** is a full-stack web application designed to simplify employee leave management.

Employees can apply for leave, track their application status, and check their remaining leave balance. Managers can review applications and approve or reject leave requests through a centralized dashboard.

The application provides a secure, user-friendly and efficient leave management experience.

---

## ✨ Key Features

<table>
<tr>
<td width="50%">

### 👨‍💼 Employee Dashboard

- 🔐 Secure registration and login
- 📝 Apply for leave
- 📅 Select leave dates
- 📊 Check leave balance
- 📋 View leave history
- 🔎 Track application status

</td>
<td width="50%">

### 👨‍💻 Manager Dashboard

- 🔐 Secure manager login
- 👥 View all employee requests
- ✅ Approve leave applications
- ❌ Reject leave applications
- 📊 Monitor pending requests
- 📋 Manage leave records

</td>
</tr>
</table>

---

## 🔄 Leave Approval Workflow

<div align="center">

```mermaid
flowchart TD
    A([👤 Employee Login]) --> B[📝 Apply for Leave]
    B --> C{📊 Balance Validation}
    C -->|Insufficient| D[❌ Request Rejected]
    C -->|Sufficient| E[⏳ Pending Request]
    E --> F[👨‍💼 Manager Review]
    F --> G{Approval Decision}
    G -->|Approve| H[✅ Leave Approved]
    G -->|Reject| I[❌ Leave Rejected]
    H --> J[📉 Update Leave Balance]
    I --> K[📋 Update Request Status]
    J --> L([🏁 Completed])
    K --> L
```

</div>

---

## 🛠️ Tech Stack

<div align="center">

| Technology | Purpose |
|---|---|
| ⚛️ React | Frontend UI |
| ⚡ Vite | Development server |
| 🎨 CSS | Styling and animations |
| 🟢 Node.js | Backend runtime |
| 🚀 Express.js | REST API |
| 🍃 MongoDB | Database |
| 🔗 Mongoose | Database modeling |
| 🔐 JWT | Authentication |
| 🔒 bcrypt | Password hashing |

</div>

---

## 📂 Project Structure

```text
leave-management/
├── backend/
│   ├── middleware/       # Authentication and role checks
│   ├── models/           # User and leave schemas
│   ├── routes/           # Authentication and leave endpoints
│   ├── .env.example
│   └── server.js
├── frontend/
│   ├── public/
<<<<<<< HEAD
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
=======
│   └── src/              # React application and styles
>>>>>>> af97618 (docs: polish project README)
├── docs/
│   ├── images/
│   │   └── leave-request-approval-pipeline.png
│   └── leave-request-approval-pipeline.pdf
<<<<<<< HEAD
│
├── postman/
│
├── README.md
└── render.yaml
```

---

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1️⃣ Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB (Local or MongoDB Atlas)
- Git

### 2️⃣ Clone Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

```bash
cd leave-management
```

### 3️⃣ Install Dependencies

Install root dependencies:
=======
├── postman/              # API request examples
├── render.yaml
├── package.json
└── README.md
```

## Local development

### Prerequisites

- Node.js and npm
- MongoDB running locally or a MongoDB Atlas connection string

### Install dependencies

Run these commands from the project root:
>>>>>>> af97618 (docs: polish project README)

```bash
npm install
npm --prefix backend install
npm --prefix frontend install
```

<<<<<<< HEAD
### 4️⃣ Configure Environment Variables
=======
### Configure the environment

Copy the example backend environment file:
>>>>>>> af97618 (docs: polish project README)

Create a `.env` file inside the backend folder.

```env
PORT=5050
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_private_secret_key
```

<<<<<<< HEAD
Replace the MongoDB connection string with your actual database URL.

**Important:** Never upload your `.env` file to GitHub.

### 5️⃣ Run the Application

From the project root:
=======
Set `MONGO_URI` to a reachable MongoDB instance and replace the example `JWT_SECRET` with a private secret. The sample configuration uses port `5050` and allows the local frontend origin.

| Variable | Used by | Purpose |
| --- | --- | --- |
| `MONGO_URI` | Backend | MongoDB connection string |
| `JWT_SECRET` | Backend | Secret used to sign and verify JWTs |
| `PORT` | Backend | API port; the sample sets `5050`, and the server defaults to `5000` if unset |
| `CLIENT_URL` | Backend | Allowed frontend origin or comma-separated origins |
| `VITE_API_URL` | Frontend | API base URL; defaults to `http://localhost:5050/api` |

### Start the application

Start both the API and frontend from the project root:
>>>>>>> af97618 (docs: polish project README)

```bash
npm run dev
```

<<<<<<< HEAD
### 6️⃣ Open in Browser

| Service | URL |
|---|---|
| 🌐 Frontend | http://localhost:5173 |
| ⚙️ Backend API | http://localhost:5050 |
| 🔗 API Base URL | http://localhost:5050/api |
=======
| Service | Local address |
| --- | --- |
| Frontend | <http://localhost:5173> |
| API base URL | `http://localhost:5050/api` |
| API health endpoint | <http://localhost:5050/> |

The health endpoint responds with `LEAVE BACKEND OK` after the database connection succeeds. The frontend defaults to the local API URL; set `VITE_API_URL` when using a different API host.

To run the services separately, use two terminals from the project root:
>>>>>>> af97618 (docs: polish project README)

---

## 🔗 API Endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| POST | `/api/leave/apply` | Employee |
| GET | `/api/leave/my` | Employee |
| GET | `/api/leave/all` | Manager |
| PATCH | `/api/leave/:id/approve` | Manager |
| PATCH | `/api/leave/:id/reject` | Manager |

🔐 Protected routes require:

```http
Authorization: Bearer YOUR_JWT_TOKEN
```

---

<<<<<<< HEAD
## 🔒 Security Features

- JWT-based authentication.
- Password hashing using bcrypt.
- Role-based access control.
- Protected API endpoints.
- Employee-only leave application.
- Manager-only approval permissions.
- Public registration always creates an Employee account.

**Manager accounts must be created or promoted by a trusted administrator.**

---

## 🗄️ Database Collections

### 👤 Users Collection

| Field | Description |
|---|---|
| name | Employee name |
| email | Unique email |
| password | Hashed password |
| role | EMPLOYEE / MANAGER |
| leaveBalance | Available leave days |

### 📋 Leaves Collection

| Field | Description |
|---|---|
| employee | Reference to user |
| startDate | Leave starting date |
| endDate | Leave ending date |
| days | Total leave days |
| reason | Leave reason |
| status | PENDING / APPROVED / REJECTED |
| timestamps | Created and updated dates |
=======
## API reference

All API routes use the `/api` prefix. Protected routes require the following header:

```http
Authorization: Bearer <token>
```

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Register an employee with `name`, `email`, and `password` |
| `POST` | `/api/auth/login` | Public | Sign in and receive a JWT |
| `POST` | `/api/leave/apply` | Employee | Submit a request with `startDate`, `endDate`, and `reason` |
| `GET` | `/api/leave/my` | Employee | Get personal requests and current leave balance |
| `GET` | `/api/leave/all` | Manager | Get all leave requests |
| `PATCH` | `/api/leave/:id/approve` | Manager | Approve a pending request and deduct its days |
| `PATCH` | `/api/leave/:id/reject` | Manager | Reject a pending request without changing the balance |

Requests with an end date before the start date or more days than the employee's available balance are rejected.

## Manager access

Public registration always creates an `EMPLOYEE` account. Manager access must be assigned by a trusted administrator in the MongoDB `users` collection. For example, in `mongosh`:

```javascript
db.users.updateOne(
  { email: "manager@example.com" },
  { $set: { role: "MANAGER" } }
)
```

After the role is updated, the manager should sign in again to receive a token with the new role. Do not expose manager-role assignment through public registration.
>>>>>>> af97618 (docs: polish project README)

---

<<<<<<< HEAD
## 🌍 Deployment

This project supports deployment using **Render and MongoDB Atlas**.

1. Create a MongoDB Atlas cluster.
2. Configure your database credentials.
3. Push your project to GitHub.
4. Open Render.
5. Select **New → Blueprint**.
6. Connect your GitHub repository.
7. Configure `MONGO_URI`.
8. Deploy the application.
=======
[`render.yaml`](render.yaml) defines a Render API service and a static frontend. MongoDB Atlas provides the hosted database.

1. Create an Atlas cluster and database user, then obtain the connection string.
2. In Render, create a Blueprint using this repository and select the `main` branch.
3. Supply the Atlas connection string as `MONGO_URI`. The Blueprint generates `JWT_SECRET` and configures the API and frontend URL settings.
4. Configure Atlas network access so the Render API can connect.
5. Deploy the services and use the URLs shown in the Render dashboard.

The API uses Render's free plan in the Blueprint and may spin down when idle. The current deployment status and service URLs are available in Render; the Blueprint configuration does not by itself confirm that the application is live.
>>>>>>> af97618 (docs: polish project README)

The frontend and backend will be deployed as separate services.

<<<<<<< HEAD
---

## 🔮 Future Enhancements

- 📧 Email notifications for leave approvals.
- 📱 Mobile-friendly interface.
- 📊 Advanced leave analytics.
- 📅 Calendar-based leave visualization.
- 🔔 Real-time notifications.
- 📄 Downloadable leave reports.
- 🏢 Multiple department management.

---

## 👨‍💻 Author

<div align="center">

### Sanjai

**Full Stack Developer**

Building efficient and user-friendly web applications.

</div>

---

<div align="center">

### ⭐ If you like this project, give it a star!

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=18&duration=3000&pause=1000&color=00C896&center=true&vCenter=true&width=500&lines=Thanks+for+visiting!;Happy+Coding+%F0%9F%9A%80" alt="Thank You" />

**Made with ❤️ using React, Node.js & MongoDB**

</div>
=======
- Passwords are hashed before storage.
- JWTs expire after one day.
- Role checks protect employee and manager endpoints.
- Public registration always assigns the employee role. Manager access should be granted only by a trusted administrator.
- Keep `.env` files, database credentials, and JWT secrets private. Never commit secrets to the repository.
>>>>>>> af97618 (docs: polish project README)
