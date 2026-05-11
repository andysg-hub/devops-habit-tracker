# DevOps Habit Tracker

A deliberately simple React + Supabase web app built to teach end-to-end DevOps pipeline skills.

**The goal is not a complex app. The goal is to understand the pipeline.**

---

## What this project teaches

- How a feature branch becomes a production deployment
- How GitHub Actions automates testing and deployment
- How Supabase migrations keep your database schema in sync across environments
- How to write acceptance-criteria-driven tests at four layers
- How to run automated E2E tests against a real deployed app

---

## Quick start (local development)

```bash
# 1. Install dependencies
npm install

# 2. Start local Supabase (requires Supabase CLI)
supabase start

# 3. Copy and fill in local env vars
cp .env.local.example .env.local
# Fill in the URL and anon key from `supabase start` output

# 4. Apply database migrations
supabase db reset

# 5. Run the app
npm run dev
```

Visit http://localhost:5173

---

## Running tests

```bash
# Unit and component tests (Vitest)
npm run test

# Unit and component tests in watch mode (reruns on file save)
npm run test:watch

# Mocked E2E tests (Playwright, no Supabase needed)
npm run test:e2e

# All checks (lint + typecheck + unit + mocked E2E)
npm run test:all
```

---

## Running real E2E tests against staging

Requires staging Supabase credentials in your environment:

```bash
STAGING_URL=https://your-staging.netlify.app \
VITE_SUPABASE_URL=https://your-project.supabase.co \
SUPABASE_SERVICE_ROLE_KEY=your-key \
npm run test:e2e:staging
```

---

## Project structure

```
src/
  components/       React UI components
  services/         Supabase database calls
  config/           Environment variable config
  tests/            Vitest unit and component tests

e2e/
  *.spec.ts         Mocked Playwright tests (local + CI)
  *.staging.spec.ts Real Playwright tests (post-deploy)
  helpers/          Mock interceptors and test data cleanup

supabase/
  migrations/       SQL migration files (committed to Git)

.github/workflows/
  pr-checks.yml         Runs on every pull request
  deploy-staging.yml    Runs on merge to develop
  deploy-production.yml Runs on version tag push

docs/
  devops-pipeline.md       How the pipeline works
  release-process.md       Step-by-step release guide
  environment-setup.md     How to set up each environment
  test-strategy.md         Why four layers of testing
  acceptance-test-matrix.md Criteria → test traceability
  issues/                  Feature specs with acceptance criteria
```

---

## Documentation

| Doc | What it covers |
|---|---|
| [DevOps Pipeline](docs/devops-pipeline.md) | How all the pieces fit together |
| [Release Process](docs/release-process.md) | Step-by-step from idea to production |
| [Environment Setup](docs/environment-setup.md) | Local, staging, production setup |
| [Test Strategy](docs/test-strategy.md) | The four test layers explained |
| [Acceptance Test Matrix](docs/acceptance-test-matrix.md) | Criteria → test traceability |

---

## Tech stack

| Layer | Technology |
|---|---|
| Front end | React 18 + TypeScript + Vite |
| Database | Supabase (Postgres) |
| Hosting | Netlify |
| CI/CD | GitHub Actions |
| Unit/component tests | Vitest + React Testing Library |
| E2E tests | Playwright |
