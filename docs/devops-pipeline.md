# DevOps Pipeline

This document explains how all the pieces of the pipeline fit together.

---

## The big picture

```
Your laptop
  └── Write code
  └── Run tests locally (fast, mocked)
  └── Push to feature branch

GitHub
  └── Open Pull Request → PR Checks run automatically
      └── Lint, TypeScript, unit tests, mocked E2E
      └── Must all pass before merge is allowed

Merge to develop
  └── Staging deploy triggers automatically
      └── Supabase migrations applied to staging DB
      └── App deployed to Netlify staging
      └── Full Playwright suite runs against real staging URL

Push tag v0.1.0 to main
  └── Production deploy triggers automatically
      └── Manual approval gate (GitHub Environments)
      └── Supabase migrations applied to production DB
      └── App deployed to Netlify production
      └── Full Playwright suite runs against real production URL
      └── GitHub Release created automatically
```

---

## What each tool does

| Tool | Role |
|---|---|
| **React + Vite** | The web app users see in their browser |
| **TypeScript** | Catches type errors before runtime |
| **Supabase** | Postgres database + REST API (no backend server needed) |
| **GitHub Actions** | Runs automated jobs on push/PR/tag events |
| **Netlify** | Hosts the built React app |
| **Vitest** | Fast unit and component test runner |
| **Playwright** | Browser automation for E2E tests |

---

## What happens on a pull request

When you open a PR into `develop` or `main`, GitHub Actions runs `.github/workflows/pr-checks.yml`:

1. Installs Node.js and dependencies
2. Runs `npm run lint` — checks code style
3. Runs `npm run typecheck` — checks TypeScript types
4. Runs `npm run test` — all Vitest unit and component tests
5. Runs `npm run test:e2e` — Playwright tests against localhost with mocked Supabase

If any step fails, the PR is blocked. The developer must fix the issue and push again.

---

## What happens when merging to develop

GitHub Actions runs `.github/workflows/deploy-staging.yml`:

1. All PR checks run again (safety net)
2. Supabase CLI links to the staging project and runs `db push` — applying any new migrations
3. The app is built with staging environment variables
4. The built app is deployed to the Netlify staging site
5. The full Playwright suite runs against the real staging URL — real database, real network

This means every merge to `develop` is automatically tested in a real environment.

---

## What happens when tagging a production release

GitHub Actions runs `.github/workflows/deploy-production.yml` when you push a tag like `v0.1.0`:

1. All checks run
2. A manual approval is required via GitHub Environments — a human must approve before production is touched
3. Supabase migrations are applied to the production database
4. The app is built and deployed to the Netlify production site
5. The full Playwright suite runs against the real production URL
6. A GitHub Release is created with the CHANGELOG contents

---

## Environment comparison

| | Local dev | Staging | Production |
|---|---|---|---|
| App URL | http://localhost:5173 | https://staging--your-app.netlify.app | https://your-app.netlify.app |
| Supabase | Local (supabase start) | Supabase staging project | Supabase production project |
| Tests | Mocked (local) + watch mode | Full real E2E after deploy | Full real E2E after deploy |
| Deploy trigger | Manual (npm run dev) | Push to develop | Tag v*.*.* |
