# Auth Service

Authentication microservice built with TypeScript, Express, and MongoDB.

## Tech Stack

- **Runtime**: Node.js 18+
- **Language**: TypeScript
- **Framework**: Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs

## Project Structure

```
auth-service/
├── src/
│   ├── app.ts              # Express app (middleware, routes, health)
│   ├── server.ts           # Server entry (DB connect, listen)
│   ├── config/
│   │   └── database.ts     # MongoDB connection
│   ├── controllers/
│   │   └── authController.ts  # Auth business logic
│   ├── models/
│   │   └── User.ts         # User model
│   ├── routes/
│   │   └── authRoutes.ts   # Route definitions
│   ├── middleware/
│   │   └── authMiddleware.ts  # JWT authentication middleware
│   └── types/
│       └── index.ts        # TypeScript type definitions
├── dist/                   # Compiled JavaScript (generated)
├── tsconfig.json           # TypeScript configuration
├── package.json
└── Dockerfile
```

## Setup

### Prerequisites

- Node.js 18+
- npm or yarn
- MongoDB (local or Docker)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create `.env` file:
```bash
cp .env.example .env
```

3. Update `.env` with your configuration:
```env
PORT=3001
MONGO_URI=mongodb://localhost:27017/authdb
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRES_IN=7d
NODE_ENV=development
```

## Development

### Run in Development Mode

```bash
npm run dev
```

This uses `ts-node-dev` for hot reloading without compilation.

### Build TypeScript

```bash
npm run build
```

Compiles TypeScript to JavaScript in the `dist/` directory.

### Run Production Build

```bash
npm run build
npm start
```

### Type Checking

```bash
npm run type-check
```

## API Endpoints

### POST /api/auth/register
Register a new user.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "...",
      "email": "user@example.com",
      "name": "John Doe"
    },
    "token": "jwt_token_here"
  }
}
```

### POST /api/auth/login
Login existing user.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "...",
      "email": "user@example.com",
      "name": "John Doe"
    },
    "token": "jwt_token_here"
  }
}
```

### GET /api/auth/me
Get current user (requires authentication).

**Headers:**
```
Authorization: Bearer <token>
```

**Response:**
```json
{
  "success": true,
  "data": {
    "user": {
      "id": "...",
      "email": "user@example.com",
      "name": "John Doe",
      "createdAt": "..."
    }
  }
}
```

### GET /health
Health check endpoint.

**Response:**
```json
{
  "status": "OK",
  "service": "auth-service",
  "port": 3001
}
```

## Docker

### Build Docker Image

```bash
docker build -t auth-service .
```

### Run Docker Container

```bash
docker run -p 3001:3001 --env-file .env auth-service
```

Or use docker-compose from the backend directory:

```bash
cd ../../..
docker-compose up
```

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 3001 |
| MONGO_URI | MongoDB connection string | - |
| JWT_SECRET | Secret key for JWT signing | - |
| JWT_EXPIRES_IN | JWT token expiration | 7d |
| NODE_ENV | Environment mode | development |
