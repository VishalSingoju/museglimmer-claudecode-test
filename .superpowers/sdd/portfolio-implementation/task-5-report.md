# Task 5 Report - Projects API Routes

## Summary
Implemented REST API routes for Projects using Next.js App Router and Prisma.

## Files Created

### `portfolio/app/api/projects/route.ts`
- **GET**: Fetches all projects ordered by `order` ascending
  ```ts
  prisma.project.findMany({ orderBy: { order: 'asc' } })
  ```
- **POST**: Creates a new project from JSON body
  ```ts
  prisma.project.create({ data: body })
  ```
  Returns 201 status on creation

### `portfolio/app/api/projects/[id]/route.ts`
- **PATCH**: Updates project by ID
  - Params are awaited per Next.js 16 App Router conventions (`params: Promise<{ id: string }>` )
  - Parses request JSON and updates via `prisma.project.update`
- **DELETE**: Deletes project by ID
  - Awaits params, deletes via `prisma.project.delete`
  - Returns `{ success: true }`

## Implementation Details
- Prisma client imported from `@/lib/prisma`
- Routes follow Next.js 16 route handler conventions with Web Request/Response APIs
- No additional validation added per task specification

## Git
Committed changes:
```
git add . && git commit -m "feat: projects api routes"
```
Commit hash: 0c978ca

## Notes
Both routes are ready for use at:
- `GET /api/projects`
- `POST /api/projects`
- `PATCH /api/projects/[id]`
- `DELETE /api/projects/[id]`
