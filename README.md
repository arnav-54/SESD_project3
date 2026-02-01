# SESD_project3 - Job Portal Backend

A production-ready RESTful API for a Job Portal application built with Node.js, Express, and TypeScript.

## Features

- **Authentication**: JWT-based auth with Role-Based Access Control (User, Recruiter, Admin).
- **Companies**: CRUD operations for companies (Recruiter only).
- **Jobs**: Post, search, filter, and apply for jobs (Coming soon).
- **Applications**: Manage job applications (Coming soon).
- **Architecture**: Layered OOP architecture (Routes -> Controllers -> Services -> Repositories).
- **Security**: Helmet, CORS, Data Sanitization (via Validation).
- **Validation**: Strict input validation using Zod.
- **Error Handling**: Centralized error handling.

## Tech Stack

- Node.js & Express
- TypeScript
- MongoDB & Mongoose
- Zod (Validation)
- JWT (Authentication)

## Project Structure

```
src/
├── config/         # Database and env config
├── controllers/    # Request handlers
├── interfaces/     # TypeScript interfaces/types
├── middleware/     # Express middleware (Auth, Error, Validation)
├── models/         # Mongoose models
├── repositories/   # Data access layer
├── routes/         # API routes
├── services/       # Business logic
├── utils/          # Utility classes (AppError, catchAsync)
├── app.ts          # App setup
└── server.ts       # Entry point
```

## Getting Started

1. `npm install`
2. Create `.env` file (see `.env.example`)
3. `npm run dev`

## API Endpoints

- `POST /api/v1/auth/register`
- `POST /api/v1/auth/login`
- `GET /api/v1/companies`
- `POST /api/v1/companies` (Recruiter only)
- `GET /api/v1/companies/:id`
- `PATCH /api/v1/companies/:id` (Owner only)
- `DELETE /api/v1/companies/:id` (Owner only)

## License
MIT
