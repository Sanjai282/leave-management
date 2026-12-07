
<div align="center">

# 🏢 Leave Management System

### ✨ Smart • Simple • Seamless Leave Management

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=22&duration=3000&pause=1000&color=36BCF7&center=true&vCenter=true&width=650&lines=Manage+Leaves+Effortlessly;Employee+%26+Manager+Dashboard;Fast+Approval+Workflow;Built+with+MERN+Technologies" alt="Typing SVG" />

<br/>

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-43853D?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)

<br/>

![Status](https://img.shields.io/badge/Project-Active-success?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)
![Version](https://img.shields.io/badge/Version-1.0.0-purple?style=flat-square)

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
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── docs/
│   ├── images/
│   │   └── leave-request-approval-pipeline.png
│   └── leave-request-approval-pipeline.pdf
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

```bash
npm install
npm --prefix backend install
npm --prefix frontend install
```

### 4️⃣ Configure Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5050
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_private_secret_key
```

Replace the MongoDB connection string with your actual database URL.

**Important:** Never upload your `.env` file to GitHub.

### 5️⃣ Run the Application

From the project root:

```bash
npm run dev
```

### 6️⃣ Open in Browser

| Service | URL |
|---|---|
| 🌐 Frontend | http://localhost:5173 |
| ⚙️ Backend API | http://localhost:5050 |
| 🔗 API Base URL | http://localhost:5050/api |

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

---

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

The frontend and backend will be deployed as separate services.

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
