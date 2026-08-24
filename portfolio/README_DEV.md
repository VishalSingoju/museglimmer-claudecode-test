# Portfolio – Local Dev

## Prerequisites
* Node 18+
* Docker Desktop running
* PostgreSQL via docker-compose

## Setup

```bash
# 1. Start DB
docker compose up -d

# 2. Install deps
npm install

# 3. Run migrations
npx prisma migrate dev --name init

# 4. Seed admin user
# set env vars
set ADMIN_EMAIL=admin@example.com
set ADMIN_PASSWORD=admin123
npx tsx scripts/seed.ts

# 5. Run dev server
npm run dev
```

Visit http://localhost:3000

Admin: http://localhost:3000/admin/login

## Env vars
DATABASE_URL=postgresql://portfolio:portfolio@localhost:5432/portfolio
NEXTAUTH_SECRET=change-me
NEXTAUTH_URL=http://localhost:3000
ADMIN_EMAIL=
ADMIN_PASSWORD=

## Notes
* Prisma 7 uses `prisma.config.ts` for datasource URL
* Admin routes protected by `src/middleware.ts`
* Images uploaded to `public/uploads`
