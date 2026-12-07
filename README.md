# Leave Management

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

## Features

| Role | Capabilities |
| --- | --- |
| Employee | Register and sign in; submit leave requests; view personal history, status, and available balance |
| Manager | View all employee requests and review details; approve or reject pending requests |

Requests are validated against the employee's available balance. Leave days are counted inclusively. Approving a request deducts its days from the balance; rejecting it does not.

## Approval workflow

![Leave request approval flow](docs/images/leave-request-approval-pipeline.png)

[View the source PDF](docs/leave-request-approval-pipeline.pdf).

New requests are saved as `PENDING` after date and balance validation. The manager's approval action checks the balance again before deducting the requested days.

## Technology

| Component | Technologies |
| --- | --- |
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens (JWT), bcryptjs |
| Deployment configuration | Render Blueprint; MongoDB Atlas |

## Project structure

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
│   └── src/              # React application and styles
├── docs/
│   ├── images/
│   │   └── leave-request-approval-pipeline.png
│   └── leave-request-approval-pipeline.pdf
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

```bash
npm install
npm --prefix backend install
npm --prefix frontend install
```

### Configure the environment

Copy the example backend environment file:

```bash
cp backend/.env.example backend/.env
```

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

```bash
npm run dev
```

| Service | Local address |
| --- | --- |
| Frontend | <http://localhost:5173> |
| API base URL | `http://localhost:5050/api` |
| API health endpoint | <http://localhost:5050/> |

The health endpoint responds with `LEAVE BACKEND OK` after the database connection succeeds. The frontend defaults to the local API URL; set `VITE_API_URL` when using a different API host.

To run the services separately, use two terminals from the project root:

```bash
npm --prefix backend run dev
```

```bash
npm --prefix frontend run dev
```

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

## Deployment

[`render.yaml`](render.yaml) defines a Render API service and a static frontend. MongoDB Atlas provides the hosted database.

1. Create an Atlas cluster and database user, then obtain the connection string.
2. In Render, create a Blueprint using this repository and select the `main` branch.
3. Supply the Atlas connection string as `MONGO_URI`. The Blueprint generates `JWT_SECRET` and configures the API and frontend URL settings.
4. Configure Atlas network access so the Render API can connect.
5. Deploy the services and use the URLs shown in the Render dashboard.

The API uses Render's free plan in the Blueprint and may spin down when idle. The current deployment status and service URLs are available in Render; the Blueprint configuration does not by itself confirm that the application is live.

## Security

- Passwords are hashed before storage.
- JWTs expire after one day.
- Role checks protect employee and manager endpoints.
- Public registration always assigns the employee role. Manager access should be granted only by a trusted administrator.
- Keep `.env` files, database credentials, and JWT secrets private. Never commit secrets to the repository.
