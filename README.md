# Leave Management

A full-stack leave management app with employee leave requests and manager review. Employees can track their available leave and request status; managers can review all requests and approve or reject pending ones.

## Features

- Register and sign in with password hashing and JSON Web Token (JWT) authentication.
- Submit leave requests with a date range and reason.
- Validate the requested days against the employee's available balance.
- Review personal request history and status as an employee.
- Review all requests and approve or reject pending requests as a manager.
- Deduct approved days from the employee's leave balance.

## Approval flow

![Leave request approval flow](docs/images/leave-request-approval-pipeline.png)

[View the original PDF](docs/leave-request-approval-pipeline.pdf).

## Technology

| Area | Technologies |
| --- | --- |
| Frontend | React, Vite, JavaScript, CSS |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| Deployment | Render Blueprint, MongoDB Atlas |

## Project structure

```text
leave-management/
├── backend/
│   ├── middleware/       # JWT authentication and role checks
│   ├── models/           # User and leave schemas
│   ├── routes/           # Authentication and leave API routes
│   ├── .env.example
│   └── server.js
├── frontend/
│   ├── public/
│   └── src/              # React app and styles
├── docs/
│   ├── images/
│   │   └── leave-request-approval-pipeline.png
│   └── leave-request-approval-pipeline.pdf
├── postman/              # API request examples
├── render.yaml
├── package.json
└── README.md
```

## Run locally

### Prerequisites

- Node.js and npm
- MongoDB running locally, or a MongoDB Atlas connection string

### Install and configure

From the project root, install each package set:

```bash
npm install
npm --prefix backend install
npm --prefix frontend install
```

Create a local backend environment file:

```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env` and set a private `JWT_SECRET`. The example uses a local MongoDB URI and sets the API port to `5050`. Keep `.env` files out of version control.

### Start the app

From the project root, start both services:

```bash
npm run dev
```

- Frontend: <http://localhost:5173>
- Backend health endpoint: <http://localhost:5050/> (responds with `LEAVE BACKEND OK`)
- API base URL: `http://localhost:5050/api`

The frontend defaults to the local API URL. To use a different API host, set `VITE_API_URL` for the frontend build.

To run the services separately, use two terminals from the project root:

```bash
npm --prefix backend run dev
```

```bash
npm --prefix frontend run dev
```

### Environment variables

| Variable | Used by | Purpose |
| --- | --- | --- |
| `MONGO_URI` | Backend | MongoDB connection string; required |
| `JWT_SECRET` | Backend | Secret used to sign and verify JWTs; required |
| `PORT` | Backend | API port; the example sets `5050`, while the server defaults to `5000` if unset |
| `CLIENT_URL` | Backend | Allowed frontend origin or comma-separated origins; the example sets `http://localhost:5173` |
| `VITE_API_URL` | Frontend | API base URL; defaults to `http://localhost:5050/api` |

## User roles

| Role | Capabilities |
| --- | --- |
| Employee | Submit leave requests, view personal requests and status, and view available leave |
| Manager | View all employee requests and approve or reject pending requests |

Public registration always creates an `EMPLOYEE`. To provision a manager, a trusted administrator must update the account's `role` to `MANAGER` in the database. The user must sign in again to receive a token with the updated role.

## API reference

All API routes use the `/api` prefix. Protected routes require an `Authorization: Bearer <token>` header.

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Register an employee with `name`, `email`, and `password` |
| `POST` | `/api/auth/login` | Public | Sign in and receive a JWT |
| `POST` | `/api/leave/apply` | Employee | Submit a request with `startDate`, `endDate`, and `reason` |
| `GET` | `/api/leave/my` | Employee | Get personal requests and current leave balance |
| `GET` | `/api/leave/all` | Manager | Get all requests with employee details |
| `PATCH` | `/api/leave/:id/approve` | Manager | Approve a pending request and deduct its days |
| `PATCH` | `/api/leave/:id/reject` | Manager | Reject a pending request without changing the balance |

Leave days are counted inclusively. Requests with an end date before the start date or more days than the employee's available balance are rejected.

## Data model

Mongoose stores data in the `users` and `leaves` collections.

- **User:** name, unique email, hashed password, role (`EMPLOYEE` or `MANAGER`), and leave balance (defaults to 20 days).
- **Leave:** employee reference, start and end dates, inclusive day count, reason, status (`PENDING`, `APPROVED`, or `REJECTED`), and timestamps.

## Deployment

[`render.yaml`](render.yaml) defines a Render web service for the API and a Render static site for the frontend. MongoDB is hosted separately on Atlas.

1. Create a MongoDB Atlas cluster and database user. Keep the connection string private.
2. In Render, select **New → Blueprint**, connect this repository, and choose the `main` branch.
3. Provide the Atlas connection string as `MONGO_URI` when prompted. The Blueprint generates `JWT_SECRET` and configures the API and frontend URLs.
4. Deploy the Blueprint and use the service URLs displayed in the Render dashboard.
5. If the API cannot connect to Atlas, allow the backend's outbound IP addresses in the Atlas IP access list and redeploy.

The Blueprint configures Render services named `sanjai282-leave-api` and `sanjai282-leave-frontend`. Deployment status and final URLs are shown in Render; this README does not imply that a deployment is currently live. The free backend service may spin down when idle, so its first request after a quiet period can take longer.

## Security

- Never commit `.env` files, database credentials, or JWT secrets.
- Use a strong, private `JWT_SECRET` and a dedicated MongoDB database user.
- Public registration cannot assign the manager role. Provision managers only through trusted database administration.
- Restrict Atlas network access to the backend's required outbound IP addresses where possible.
