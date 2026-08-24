# Task 2 Report: Prisma Schema and Migrations

**Date:** 2026-08-24
**Worktree:** /d/test muse glimmer/.claude/worktrees/portfolio
**Branch:** worktree-portfolio
**Commit:** e6195e2776a144bd50389d532bb0ab17537eca10

## Summary

Prisma schema initialized with models Project, PageContent, Message, AdminUser. Schema formatted to valid Prisma 7 syntax and datasource URL moved to `prisma.config.ts` per Prisma 7 breaking changes. Prisma Client generated successfully. Migration creation attempted but blocked by unavailable PostgreSQL.

## Actions performed

1. **Schema update**
   - Replaced placeholder `portfolio/prisma/schema.prisma` with models:
     - `Project` with id, title, description, images[], link?, featured, order, createdAt
     - `PageContent` with key @id, value
     - `Message` with id, name, email, content, createdAt, read
     - `AdminUser` with id, email @unique, passwordHash
   - Reformatted from one-liner blocks to multiline Prisma syntax — original one-liner `datasource db { provider = "..."; url = ... }` is invalid for Prisma parser.
   - Removed `url` from datasource block to comply with Prisma 7.9.1; URL now configured via `prisma.config.ts`.

2. **Prisma 7 config**
   - Created `portfolio/prisma.config.ts` using `defineConfig` from `prisma/config` with `datasource.url` loaded from `process.env.DATABASE_URL`.
   - Schema now contains:
     ```
     datasource db { provider = "postgresql" }
     ```

3. **Generate**
   - `cd portfolio && npx prisma generate` succeeded:
     `✔ Generated Prisma Client (v7.9.1)`

4. **Migrate attempt**
   - `cd portfolio && npx prisma migrate dev --name init` attempted.
   - Error: `P1001: Can't reach database server at localhost:5432`
   - `--create-only` variant also requires a live connection to inspect current migration state.
   - PostgreSQL service defined in `portfolio/docker-compose.yml` is not running; Docker daemon is unreachable in this session (`failed to connect to docker API`). Additionally `docker-compose.yml` volumes syntax is invalid: `volumes: {pgdata:{}}`.

5. **Commit**
   - `git add . && git commit -m "feat: prisma schema init"`
   - Commit hash: `e6195e2776a144bd50389d532bb0ab17537eca10`
   - Files changed:
     - `portfolio/prisma/schema.prisma`
     - `portfolio/prisma.config.ts` (new)

## Concerns

1. **Schema syntax mismatch** – Task specification provided one-line blocks e.g. `datasource db { provider = "postgresql"; url = env("DATABASE_URL") }` and `model PageContent { key String @id; value String }`. Prisma 5/7 parser rejects one-liner blocks with P1012 “This line is invalid. It does not start with any known Prisma schema keyword.” Validated with `npx prisma validate`. Schema reformatted to multiline standard syntax.

2. **Prisma 7 breaking change – datasource url** – Prisma 7.9.1 removed `url` from schema files. Keeping `url = env("DATABASE_URL")` in `schema.prisma` produces validation error: “The datasource property `url` is no longer supported in schema files. Move connection URLs for Migrate to `prisma.config.ts`”. Resolved by moving URL to `prisma.config.ts` per Prisma docs.

3. **Database unavailable** – `DATABASE_URL` points to `postgresql://portfolio:portfolio@localhost:5432/portfolio`. Port 5432 is closed and Docker Desktop daemon is not reachable from Git Bash. `docker-compose.yml` also contains invalid YAML for volumes. Migration cannot be created/applied until PostgreSQL is running. `prisma generate` works without DB; `prisma migrate dev` does not.

4. **Environment** – `.env` files are gitignored. `DATABASE_URL` is present locally but no running DB. If migrations are to be run in CI, ensure `prisma.config.ts` is present and `DATABASE_URL` is provided as secret.

## Next steps

- Fix `portfolio/docker-compose.yml` volumes syntax and start PostgreSQL, e.g. `docker compose up -d db`.
- Re-run `npx prisma migrate dev --name init` to create initial migration and apply schema.
- Consider committing `.env.example` for onboarding.
- Run `npm audit fix` for 3 high severity vulnerabilities noted in Task 1.
