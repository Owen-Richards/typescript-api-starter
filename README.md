# TypeScript API Starter

A sketch of a TypeScript API built with Fastify, Prisma, and Zod.

> **Archived and incomplete. Do not deploy this.** The JWT plugin is never registered, so the project does not compile. The user routes, including delete, have no authentication. There are no tests.

## Features

- **Fastify** - High-performance web framework
- **TypeScript** - Strict mode
- **Prisma ORM** - Type-safe database access with PostgreSQL
- **Password hashing** - bcrypt (token signing is unfinished)
- **Validation** - Zod schemas for request validation
- **Error Handling** - Global error handler with typed errors
- **Rate Limiting** - Built-in rate limiting middleware
- **Health Checks** - Liveness, readiness, and detailed health endpoints
- **Logging** - Structured logging with Pino
- **Docker** - Multi-stage Dockerfile

## Project Structure

```
src/
├── config/           # Environment configuration with Zod validation
├── common/
│   ├── middleware/   # Error handling, auth middleware
│   └── prisma.ts     # Prisma client singleton
├── modules/
│   ├── auth/         # Authentication (register, login)
│   ├── users/        # User CRUD operations
│   └── health/       # Health check endpoints
└── server.ts         # Application entry point
```

## Getting Started

### Prerequisites

- Node.js 20+
- PostgreSQL 15+
- Docker (optional)

### Installation

```bash
# Clone the repository
git clone https://github.com/Owen-Richards/typescript-api-starter.git
cd typescript-api-starter

# Install dependencies
npm install

# Set up environment
cp .env.example .env

# Run database migrations
npx prisma migrate dev

# Start development server
npm run dev
```

### Environment Variables

```env
NODE_ENV=development
PORT=3000
DATABASE_URL=postgresql://user:password@localhost:5432/mydb
JWT_SECRET=your-super-secret-jwt-key-min-32-chars
JWT_EXPIRES_IN=7d
CORS_ORIGIN=*
LOG_LEVEL=info
```

## API Endpoints

### Health

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Detailed health check |
| GET | `/health/live` | Liveness probe |
| GET | `/health/ready` | Readiness probe |

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |

### Users

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | List users (paginated) |
| GET | `/api/users/:id` | Get user by ID |
| PATCH | `/api/users/:id` | Update user |
| DELETE | `/api/users/:id` | Delete user |

## Docker

```bash
# Build image
docker build -t typescript-api-starter .

# Run container
docker run -p 3000:3000 \
  -e DATABASE_URL=postgresql://... \
  -e JWT_SECRET=... \
  typescript-api-starter
```

## License

MIT
