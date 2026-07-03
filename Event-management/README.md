# Event & Workshop Management System v1.0

A full-stack web application for managing college workshops and events with online registration and an admin dashboard.

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| Frontend | React (Vite), Tailwind CSS, React Router, Axios, React Hook Form, React Hot Toast, Lucide Icons |
| Backend | Node.js, Express.js, Prisma ORM, JWT, bcrypt |
| Database | SQLite |

## Project Structure

```
Event-management/
├── backend/          # Express API + Prisma
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── prisma/
│   └── server.js
├── src/              # React frontend
│   ├── components/
│   ├── context/
│   ├── layouts/
│   ├── pages/
│   └── services/
└── package.json
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
npx prisma migrate dev
node prisma/seed.js
npm run dev
```

Backend runs at **http://localhost:5000**

### 2. Frontend Setup

```bash
# From project root
npm install
npm run dev
```

Frontend runs at **http://localhost:5173**

## Default Admin Credentials

| Field | Value |
|-------|-------|
| Email | lokeshkonna2007@gmail.com |
| Password | Qwertpoiuy@280495 |

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/admin/login | No | Admin login |
| GET | /api/admin/dashboard | Yes | Dashboard stats |
| GET | /api/events | No | List upcoming events |
| GET | /api/events/featured | No | Featured events |
| GET | /api/events/:id | No | Event details |
| POST | /api/events | Yes | Create event |
| PUT | /api/events/:id | Yes | Update event |
| DELETE | /api/events/:id | Yes | Delete event |
| POST | /api/register | No | Register for event |
| GET | /api/registrations | Yes | List registrations |
| DELETE | /api/registrations/:id | Yes | Delete registration |
| GET | /api/registrations/export | Yes | Export CSV |

## Features

### User Module
- Browse upcoming events with search and category filter
- View event details with seat availability
- Online registration with form validation
- Registration success confirmation

### Admin Module
- JWT-secured login
- Dashboard with stats and recent registrations
- Full CRUD for events
- View, search, filter, and delete registrations
- Export registrations to CSV

## Environment Variables

See `backend/.env.example` for required backend variables.

## License

MIT
