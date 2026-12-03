# EventHive – Event & Ticket Booking Platform

EventHive is a backend API for managing events, ticket bookings, and users with JWT-based authentication and role-based authorization.

## Features

- User registration and login
- JWT authentication
- Role-based authorization
- Create, update, and delete events
- Search and browse events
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

Clone the repository:

```bash
git clone https://github.com/jahir002201/EventHive.git
cd EventHive
```

Install dependencies:

```bash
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

## Run the Project

**Development:**

```bash
npm run dev
```

**Build:**

```bash
npm run build
```

## Project Structure

```text
EventHive/
│
├── src/
│   ├── app.ts
│   ├── server.ts
│   │
│   ├── config/
│   │   ├── db.ts
│   │   └── env.ts
│   │
│   ├── middleware/
│   │   ├── auth.interface.ts
│   │   ├── auth.middleware.ts
│   │   ├── error.middleware.ts
│   │   └── index.d.ts
│   │
│   ├── modules/
│   │   ├── auth/
│   │   │   ├── auth.controller.ts
│   │   │   ├── auth.interface.ts
│   │   │   ├── auth.route.ts
│   │   │   └── auth.service.ts
│   │   │
│   │   ├── event/
│   │   │   ├── event.controller.ts
│   │   │   ├── event.interface.ts
│   │   │   ├── event.route.ts
│   │   │   └── event.service.ts
│   │   │
│   │   └── booking/
│   │       ├── booking.controller.ts
│   │       ├── booking.interface.ts
│   │       ├── booking.route.ts
│   │       └── booking.service.ts
│   │
│   ├── types/
│   │   └── index.ts
│   │
│   └── utils/
│       └── AppError.ts
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
├── tsup.config.ts
├── vercel.json
└── README.md
```

## Authentication & Authorization

Protected routes require an `Authorization` header containing a valid JWT token.

**Example:**

```http
Authorization: <JWT_TOKEN> or Authorization: Bearer <JWT_TOKEN>
```

The API also accepts a token or without the `Bearer` prefix.

### User Roles

**Attendee**
- Browse events
- Book event tickets
- View own bookings
- Cancel own bookings

**Organizer**
- Create events
- Update own events
- Delete own events
- Use booking features
- Cannot book their own events

## API Endpoints

**Base URL:**

```text
https://eventhive-production-14c03441.up.railway.app/api/v1
```

### Authentication

| Method | Endpoint | Access |
|---|---|---|
| POST | `/auth/signup` | Public |
| POST | `/auth/login` | Public |

### Events

| Method | Endpoint | Access |
|---|---|---|
| POST | `/events` | Organizer |
| GET | `/events` | Public |
| GET | `/events/:id` | Public |
| PATCH | `/events/:id` | Event Owner |
| DELETE | `/events/:id` | Event Owner |

**Search events:**

```http
GET /events?search=TypeScript
```

### Bookings

| Method | Endpoint | Access |
|---|---|---|
| POST | `/bookings` | Authenticated |
| GET | `/bookings` | Authenticated |
| PATCH | `/bookings/:id/cancel` | Booking Owner |

## Database

The application uses PostgreSQL with the following tables:

- `users`
- `events`
- `bookings`

**Backend Hosting:** Railway

**Database Hosting:** NeonDB

## Project Links

**GitHub Repository:**  
https://github.com/jahir002201/EventHive

**Live Backend:**  
https://eventhive-production-14c03441.up.railway.app/

**API Base URL:**  
https://eventhive-production-14c03441.up.railway.app/api/v1

**Interview Video:**  
https://drive.google.com/drive/folders/1xVrUqngzkR8ifzJuldHpC__2bNxuzr50?usp=drive_link

## Author

**Jahirul Islam**

GitHub: https://github.com/jahir002201