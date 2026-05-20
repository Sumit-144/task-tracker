# Task Tracker

A full-stack task management application built as a learning project 
targeting production-level patterns — layered backend architecture, 
ownership-based authorization, and cursor-based pagination.

Built with Node.js, TypeScript, PostgreSQL, Prisma, React, and Tailwind CSS.

# Demo
![Task Tracker Demo](client/src/assets/task-tracker-readme-gif.gif)

## Architecture

### Backend
The backend follows strict separation-of-concerns with distinct layers:

routes → controllers → services → repositories → database

Each layer has a single responsibility. Validation lives in a separate
`validations/` layer using Zod, and types are co-located with the schemas
that produce them. Middlewares handle cross-cutting concerns like
authentication and error handling independently of business logic.

### Frontend
The frontend mirrors the backend's separation-of-concerns principle:

pages/components → context → api layer → backend

- **Auth state** is managed via React Context (`AuthContext`), keeping
  token and user data in memory rather than `localStorage` for security
- **API calls** are centralized through a shared `apiClient` (axios instance)
  with request/response interceptors handling token attachment and silent
  refresh automatically
- **Validation** uses Zod schemas on the client side, mirroring the
  backend validation layer
- **Route protection** is handled by a `ProtectedRoute` wrapper that
  guards all authenticated routes at the router level

## Features

**Authentication & Security**
JWT-based auth with refresh token rotation and reuse detection — compromised 
tokens invalidate the entire token family. Refresh tokens are stored in 
HttpOnly cookies; access tokens are kept in memory, never in localStorage. 
Includes silent background refresh, concurrent request queuing, and 
server-side token invalidation on logout.

**Authorization**
Route-level auth guards with ownership-based access control — users can only 
read and modify their own resources.

**Validation**
Zod schemas enforced at the route level on both request bodies and query 
params, with client-side schemas mirroring backend validation for consistent 
error handling across the stack.

**API Design**
Full CRUD with proper PATCH semantics for partial updates. Offset pagination 
for projects, cursor pagination for tasks for stability under concurrent writes.

**Architecture**
Strict separation of concerns across both frontend and backend — controllers, 
services, repositories, validation, and middleware are fully decoupled, keeping 
business logic isolated and each layer independently testable.

**Error Handling**
Centralised global error handler — all errors funnel through a single 
middleware, keeping controllers clean and error responses consistent.

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js + TypeScript |
| Framework | Express |
| Database | PostgreSQL via Prisma ORM |
| Validation | Zod |
| Frontend | React + Tailwind CSS + Vite |

## Project Structure

```text
/client
├── src
│   ├── api           # Axios apiClient + per-resource API functions
│   ├── context       # AuthContext — global auth state
│   ├── components    # Reusable UI components
│   ├── pages         # Route-level page components
│   ├── router        # Route definitions + ProtectedRoute guard
│   ├── schemas       # Zod validation schemas
│   └── types         # Shared TypeScript types

/server
├── src
│   ├── controllers   # Request/response handling
│   ├── services      # Business logic
│   ├── repositories  # Database queries via Prisma
│   ├── validations   # Zod schemas + inferred types
│   ├── middlewares   # Auth guards, error handling
│   ├── types         # Shared TypeScript types
│   └── routes        # Express route definitions
```

## Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository

```bash
git clone <repo-url>
cd <project-folder>
```

### 2. Install dependencies

Install dependencies for both the server and client applications.

```bash
cd server && npm install
cd ../client && npm install
```

### 3. Configure environment variables

Create the server environment file:

```bash
cp server/.env.example server/.env
```

Update the following variables inside `server/.env`:

- `DATABASE_URL`
- `JWT_SECRET`
- `JWT_REFRESH_SECRET`
- `CLIENT_ORIGIN`

Create the client environment file:

```bash
echo "VITE_API_URL=http://localhost:4000/api" > client/.env
```

### 4. Run database migrations

```bash
cd server && npx prisma migrate dev
```

### 5. Start the development servers

Start the backend server:

```bash
cd server && npm run dev
```

Start the frontend client:

```bash
cd client && npm run dev
```
