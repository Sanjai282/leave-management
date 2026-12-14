# Leave Management

A leave management application with a React/Vite frontend and an Express/MongoDB API. Employees can submit and track leave requests, while managers can review and approve or reject requests.

## Project structure

```text
leave-management/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── Leave.js
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── leave.js
│   ├── .gitignore
│   ├── .env.example
│   ├── package-lock.json
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   │   ├── favicon.svg
│   │   └── icons.svg
│   ├── src/
│   │   ├── assets/
│   │   │   ├── hero.png
│   │   │   ├── react.svg
│   │   │   └── vite.svg
│   │   ├── App.css
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .gitignore
│   ├── .oxlintrc.json
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   ├── README.md
│   └── vite.config.js
├── docs/
│   ├── images/
│   │   ├── Application architecture.png
│   │   ├── End-to-end workflow.png
│   │   └── leave-request-approval-pipeline.png
│   └── leave-request-approval-pipeline.pdf
├── postman/
│   ├── collections/
│   │   └── Leave Management/
│   │       ├── all-leaves.request.yaml
│   │       ├── apply-leave.request.yaml
│   │       ├── login.request.yaml
│   │       └── my-leaves.request.yaml
│   └── globals/
│       └── workspace.globals.yaml
├── .gitignore
├── package-lock.json
├── package.json
├── render.yaml
└── README.md
```

## Tech stack

- Frontend: React, Vite, JavaScript, CSS
- Backend: Node.js, Express
- Database: MongoDB with Mongoose
- Authentication: JSON Web Tokens and bcrypt password hashing

## User roles and permissions

- **Employee** (default role): register, sign in, submit leave requests, and view their own requests and leave balance.
- **Manager**: view all leave requests and approve or reject pending requests.

The API restricts leave operations by role. Public registration always creates an `EMPLOYEE` account. Managers must be provisioned by a trusted administrator.

## Application architecture

The architecture diagram shows a request moving from the React UI with a Bearer JWT through the Express app, authentication and leave routes, JWT and role checks, route handlers and business rules, Mongoose models, and MongoDB.

![Application architecture](docs/images/Application%20architecture.png)

## End-to-end workflow

The role-based diagram covers authentication, employee and administrator dashboards, leave submission and decisions, backend processing, and storage. CSV/Excel import-export and scheduled system jobs are not currently implemented.

![Leave management end-to-end workflow](docs/images/End-to-end%20workflow.png)

## Leave request approval flow

The diagram shows how employees submit leave requests, how balances are validated, and how managers review and approve or reject pending requests.

![Leave request approval pipeline](docs/images/leave-request-approval-pipeline.png)

[Open the original PDF](docs/leave-request-approval-pipeline.pdf).

## API endpoints

All API routes use the `/api` prefix.

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Create an account |
| `POST` | `/api/auth/login` | Public | Sign in and receive a JWT |
| `POST` | `/api/leave/apply` | Employee | Submit a leave request |
| `GET` | `/api/leave/my` | Employee | Get own requests and leave balance |
| `GET` | `/api/leave/all` | Manager | List all requests |
| `PATCH` | `/api/leave/:id/approve` | Manager | Approve a pending request |
| `PATCH` | `/api/leave/:id/reject` | Manager | Reject a pending request |

Protected endpoints require `Authorization: Bearer <token>`.

## Database collections

Mongoose creates the `users` and `leaves` collections.

- **User**: `name` (required), `email` (required, unique), `password` (required and hashed), `role` (`EMPLOYEE` or `MANAGER`, defaults to `EMPLOYEE`), and `leaveBalance` (defaults to 20).
- **Leave**: `employee` (required reference to a user), `startDate`, `endDate`, `days`, `reason`, `status` (`PENDING`, `APPROVED`, or `REJECTED`), and Mongoose `createdAt`/`updatedAt` timestamps.

## Run locally

Requirements: Node.js and MongoDB (local or hosted).

1. Install dependencies:

   ```sh
   npm install
   npm --prefix backend install
   npm --prefix frontend install
   ```

2. Copy `backend/.env.example` to `backend/.env` and set `MONGO_URI` and a private `JWT_SECRET`.
3. Start the API and frontend from the project root:

   ```sh
   npm run dev
   ```

   The frontend runs at `http://localhost:5173`; the API runs at `http://localhost:5050`. The frontend uses `http://localhost:5050/api` by default; set `VITE_API_URL` when the API is hosted elsewhere.

To run either service separately, use `npm --prefix backend run dev` and `npm --prefix frontend run dev` in separate terminals.

## Deployment

The root-level `render.yaml` configures the backend as a Render Blueprint. To deploy:

1. Create a MongoDB Atlas cluster and database user. Keep the database password and connection string private.
2. In Render, choose **New > Blueprint**, connect this repository, and select the `main` branch.
3. When prompted for `MONGO_URI`, enter the Atlas connection string for the `leave-management` database. Render generates `JWT_SECRET`.
4. Deploy the Blueprint. Render builds and starts the backend from the `backend` directory. The API URL appears in the Render dashboard; its `/` endpoint returns `LEAVE BACKEND OK`.
5. If the backend cannot connect to Atlas, allow the backend's outbound IP addresses from its Render settings in the Atlas IP access list, then redeploy.

The free Render backend may spin down when idle, so the first request after a quiet period can take longer. The local development URLs are not the deployed URLs.

If you deploy a browser-based frontend later, set the backend's `CLIENT_URL` environment variable in Render to that frontend's URL so the API allows its cross-origin requests.

To create a manager account, promote a trusted account directly in the database; never allow public sign-up to assign the manager role.

Never commit `.env` files, database credentials, or JWT secrets.
