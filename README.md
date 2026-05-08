# Task Tracker

A full-stack task management application built as a learning project 
targeting production-level patterns — layered backend architecture, 
ownership-based authorization, and cursor-based pagination.

Built with Node.js, TypeScript, PostgreSQL, Prisma, React, and Tailwind CSS.

# Demo
![Task Tracker Demo](client/src/assets/task-tracker-readme-gif.gif)

## Architecture

The backend follows a strict separation-of-concerns with distinct layers:

controllers → services → repositories → database

Each layer has a single responsibility. Validation lives in a separate 
`validations/` layer using Zod, and types are co-located with the schemas 
that produce them.

## Features

**Backend**
- JWT authentication with route-level authorization guards
- Ownership-based access control — users can only modify their own resources
- Cursor pagination for efficient, stable list queries
- Zod validation schemas with `.partial().refine()` pattern for safe 
  partial updates (PATCH semantics)
- Single-query ownership checks via Prisma nested `where` on relations

**Frontend**
- React with Tailwind CSS, built with Vite
- Decoupled loading and submission states to avoid UI flicker

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js + TypeScript |
| Framework | Express |
| Database | PostgreSQL via Prisma ORM |
| Validation | Zod |
| Frontend | React + Tailwind CSS + Vite |

## Project Structure

\`\`\`
/client     # React frontend
/server     # Express backend
  /src
    /controllers
    /services
    /repositories
    /validations
    /middlewares
    /types
    /routes
\`\`\`

## Getting Started

\`\`\`bash
# Clone the repo
git clone <repo-url>

# Install dependencies
cd server && npm install
cd ../client && npm install

# Set up environment variables
cp server/.env.example server/.env
# Fill in DATABASE_URL and JWT_SECRET

# Run migrations
cd server && npx prisma migrate dev

# Start development servers
cd server && npm run dev
cd client && npm run dev
\`\`\`

## Upcoming

- Refresh token rotation with multiple active sessions
- Token invalidation on logout
- File attachments