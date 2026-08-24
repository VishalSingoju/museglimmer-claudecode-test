# Test Muse Glimmer

Initial commit

## Portfolio Worktree

Active portfolio implementation is in git worktree `worktree-portfolio`:

- Path: `.claude/worktrees/portfolio/portfolio/`
- Branch: `worktree-portfolio` → `origin/worktree-portfolio`
- Docs: `docs/superpowers/specs/2026-08-24-portfolio-design.md`
- Plan: `docs/superpowers/plans/2026-08-24-portfolio-implementation.md`
- Dev guide: `.claude/worktrees/portfolio/portfolio/README_DEV.md`

Quick start:
```bash
cd .claude/worktrees/portfolio/portfolio
docker compose up -d
npm install
npx prisma migrate dev --name init
npx tsx scripts/seed.ts
npm run dev
```
