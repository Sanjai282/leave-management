# Leave Management

A leave management application with a React/Vite frontend and an Express/MongoDB API. Employees can submit and track leave requests, while managers can review and approve or reject requests.

## Project structure

```text
leave-management/
├── backend/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
├── docs/
│   ├── images/
│   │   └── leave-request-approval-pipeline.png
│   └── leave-request-approval-pipeline.pdf
├── postman/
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

The project has not been deployed yet. Add the live URLs here after deploying:

- Frontend: _not deployed_
- Backend: _not deployed_

Suggested deployment configuration:

1. Create a MongoDB database and keep its connection string private.
2. Deploy the backend from the `backend` directory with `npm install` as the build command and `npm start` as the start command. Set `MONGO_URI`, `JWT_SECRET`, and `CLIENT_URL` in the hosting provider's environment settings. `CLIENT_URL` should be the deployed frontend origin.
3. Deploy the frontend from the `frontend` directory with `npm install`, `npm run build`, and `dist` as the output directory.
4. Configure the deployed frontend's `VITE_API_URL` to the backend URL followed by `/api`.

To create a manager account, promote a trusted account directly in the database; never allow public sign-up to assign the manager role.

Never commit `.env` files, database credentials, or JWT secrets.
