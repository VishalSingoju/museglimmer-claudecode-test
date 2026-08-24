# Task 3 Report: Prisma Client Lib

## Summary
Created singleton PrismaClient instance for the portfolio project.

## Actions Completed

### 1. File Creation
Created `portfolio/lib/prisma.ts` with singleton pattern:
```ts
import { PrismaClient } from '@prisma/client'
const globalForPrisma = global as unknown as { prisma?: PrismaClient }
export const prisma = globalForPrisma.prisma ?? new PrismaClient()
if (process.env.NODE_ENV !== 'production') globalForPrisma.prisma = prisma
```
File path: `portfolio/lib/prisma.ts`

Directory `portfolio/lib/` was created as it did not exist.

### 2. Connection Test
Executed `cd portfolio && npx prisma db pull`
- Command executed successfully
- Expected failure occurred: `Error: P1001 Can't reach database server at localhost:5432`
- This confirms Prisma CLI is configured and schema is loadable; database is not running as expected for this environment

### 3. Commit
Committed changes:
```
git add . && git commit -m "feat: add prisma client singleton"
```
Commit hash: 8de8491
Files added:
- `portfolio/lib/prisma.ts`

## Notes
- Prisma client uses global singleton pattern to prevent multiple instances during hot reload in development
- Schema loaded from `portfolio/prisma/schema.prisma` with PostgreSQL datasource at localhost:5432
- No database server running; connection test failed as anticipated
