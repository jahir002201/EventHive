# EventHive – Event & Ticket Booking Platform

EventHive is a backend API for managing events, ticket bookings, and users.

## Features
- User registration and login
- JWT authentication
- Role-based authorization
- Create, update, and delete events
- Search events
- Book and cancel tickets
- Manage available seats

## Technology Stack
- Node.js
- TypeScript
- Express.js
- PostgreSQL
- pg
- bcrypt
- jsonwebtoken

## Installation

```bash
git clone https://github.com/jahir002201/EventHive.git
cd EventHive
npm install
```

Copy `.env.example` to `.env` and update the values:

```bash
cp .env.example .env
```

## Environment Variables

The `.env.example` file contains:

```env
PORT=5000
DATABASE_URL=your_postgresql_connection_string
JWT_SECRET=your_jwt_secret
JWT_EXPIRES_IN=7d
```

## Run Project

Development:

```bash
npm run dev
```

Build:

```bash
npm run build
```

## API Endpoints

Base URL: `/api/v1`

| Method | Endpoint | Access |
|---|---|---|
| POST | `/auth/signup` | Public |
| POST | `/auth/login` | Public |
| POST | `/events` | Organizer |
| GET | `/events` | Public |
| GET | `/events/:id` | Public |
| PATCH | `/events/:id` | Organizer |
| DELETE | `/events/:id` | Organizer |
| POST | `/bookings` | Authenticated |
| GET | `/bookings` | Authenticated |
| PATCH | `/bookings/:id/cancel` | Authenticated |

## Database

PostgreSQL tables:
- users
- events
- bookings

## Live Backend

`https://eventhive-production-14c03441.up.railway.app/`

## Interview Video

`YOUR_INTERVIEW_VIDEO_LINK`

## Author

Jahirul Islam