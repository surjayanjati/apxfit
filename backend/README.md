# Backend Services

Backend microservices architecture built with TypeScript, Docker, Nginx, and MongoDB.

## Structure

- `services/` - Individual microservices
- `nginx/` - Nginx reverse proxy configuration
- `docker-compose.yml` - Docker orchestration

## Quick Start

1. Start all services:
```bash
docker-compose up -d
```

2. View logs:
```bash
docker-compose logs -f
```

3. Stop services:
```bash
docker-compose down
```

## Services

### Auth Service
- **Language**: TypeScript
- **Port**: 3001
- **Routes**: `/api/auth/*`
- **Database**: MongoDB
- **Tech**: Express, Mongoose, JWT

## Development

### Running Individual Services

```bash
cd services/auth-service
npm install
npm run dev  # TypeScript development mode with hot reload
```

For production build:
```bash
npm run build  # Compile TypeScript
npm start      # Run compiled JavaScript
```

Make sure MongoDB is running:
```bash
docker-compose up -d mongo
```

## Environment Variables

Each service should have its own `.env` file. See `.env.example` in each service directory.
