# APX FIT - Fitness App Project

A complete fitness app project with microservices backend and React Native mobile app.

**Repository:** [https://github.com/surjayanjati/apxfit](https://github.com/surjayanjati/apxfit)

## Project Structure

```
apx/
├── apxfit/
│   ├── app/                    # React Native mobile app
│   │   ├── src/
│   │   │   ├── screens/       # App screens
│   │   │   ├── navigation/    # Navigation setup
│   │   │   ├── theme/         # Theme system
│   │   │   └── config/        # Configuration
│   │   └── package.json
│   └── backend/               # Backend services
│       ├── services/
│       │   └── auth-service/  # Authentication service (TypeScript)
│       ├── nginx/             # Nginx reverse proxy
│       └── docker-compose.yml # Docker orchestration
└── README.md
```

## Components

### Backend (Microservices)
- **TypeScript** - Node.js/Express microservices
- **Docker** - Containerization
- **Nginx** - Reverse proxy and API gateway
- **MongoDB** - Database

**Location:** `apxfit/backend/`

### Mobile App (React Native)
- **Bare Workflow** - React Native 0.83.1
- **TypeScript** - Type-safe development
- **Black & White Theme** - Minimal, clean design
- **Navigation** - React Navigation stack

**Location:** `apxfit/app/`

## GitHub setup

**Project root = `apxfit/`** (git repo and [apxfit](https://github.com/surjayanjati/apxfit) live here).

If you previously ran setup from `apx/`, remove the parent git repo so only `apxfit` is tracked:

```bash
rm -rf apx/.git
```

**Run from `apxfit/`** in your terminal:

```bash
cd apxfit
chmod +x scripts/setup-github.sh
./scripts/setup-github.sh
```

Then add, commit, and push (still from `apxfit/`):

```bash
git add .
git commit -m "Initial commit"
git branch -M main
git push -u origin main
```

If the remote already has content, pull first:

```bash
git pull origin main --allow-unrelated-histories
# resolve conflicts if any, then:
git push -u origin main
```

### App folder shows arrow on GitHub / can't open it

If `app` was its own git repo, the parent treats it as a submodule (arrow on GitHub, can't drill in). Fix it:

```bash
cd apxfit
rm -rf app/.git
git rm --cached app 2>/dev/null || true   # unstage submodule ref
git add app
git commit -m "Track app as normal folder"
git push
```

## Quick Start

### Backend Services

1. Navigate to backend directory:
```bash
cd apxfit/backend
```

2. Start all services with Docker Compose:
```bash
docker-compose up -d
```

3. View logs:
```bash
docker-compose logs -f
```

4. Stop services:
```bash
docker-compose down
```

### Mobile App

1. Navigate to app directory:
```bash
cd apxfit/app
```

2. Install dependencies:
```bash
npm install
```

3. For iOS, install CocoaPods:
```bash
cd ios
bundle install
bundle exec pod install
cd ..
```

4. Run the app:
```bash
# iOS
npm run ios

# Android
npm run android
```

## Services Endpoints

- **Nginx (API Gateway)**: http://localhost
- **Auth Service**: http://localhost:3001
- **MongoDB**: localhost:27017

## API Routes

### Auth Service
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (requires authentication)

## Documentation

- **Backend**: See `apxfit/backend/README.md`
- **Mobile App**: See `apxfit/app/README.md`
- **Auth Service**: See `apxfit/backend/services/auth-service/README.md`

## Prerequisites

- Docker and Docker Compose
- Node.js 20+
- React Native CLI
- iOS: Xcode 14+ with CocoaPods
- Android: Android Studio with JDK 17+

## Development

### Backend Development

```bash
cd apxfit/backend
cd services/auth-service
npm install
npm run dev
```

### Mobile App Development

```bash
cd apxfit/app
npm install
npm start
```

In another terminal:
```bash
npm run ios  # or npm run android
```

## License

Private project
