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

## MongoDB port

MongoDB is exposed as `HOST_PORT:27017` in `docker-compose.yml`. To use a different **host** port (e.g. 27018):

1. Edit `docker-compose.yml` → `mongo` → `ports`:
   ```yaml
   ports:
     - "27018:27017"   # host 27018 → container 27017
   ```
2. Restart: `docker-compose up -d mongo`.
3. Connect from your machine: `mongodb://localhost:27018` (Compass, etc.).

The auth service uses `mongodb://mongo:27017` inside Docker; that stays the same. Only change the left side of `ports` if you need a different host port.
