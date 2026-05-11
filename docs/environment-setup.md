# Environment Setup

How to set up local development, staging, and production.

---

## Prerequisites

- Node.js 22+
- npm 10+
- Supabase CLI: `npm install -g supabase`
- Git

---

## Local development setup

### 1. Install dependencies

```bash
cd devops-habit-tracker
npm install
```

### 2. Start local Supabase

```bash
supabase start
```

This starts a local Postgres database and Supabase API. When it starts, it prints your local credentials:

```
API URL: http://127.0.0.1:54321
anon key: eyJ...
```

### 3. Create your local env file

```bash
cp .env.local.example .env.local
```

Fill in the values from `supabase start` output:

```
VITE_SUPABASE_URL=http://127.0.0.1:54321
VITE_SUPABASE_ANON_KEY=eyJ...
```

### 4. Apply migrations locally

```bash
supabase db reset
```

This applies all migrations in `supabase/migrations/` to your local database.

### 5. Run the app

```bash
npm run dev
```

Visit http://localhost:5173

---

## Staging Supabase project setup

1. Go to [supabase.com](https://supabase.com) and create a new project (e.g. `habit-tracker-staging`)
2. Note the **Project Reference ID** (found in Project Settings → General)
3. Note the **API URL** and **anon key** (found in Project Settings → API)
4. Note the **database password** you set when creating the project
5. Generate a **service role key** (Project Settings → API → Service role key)

---

## Production Supabase project setup

Repeat the staging steps but create a separate project (e.g. `habit-tracker-production`).

**Never share credentials between staging and production.**

---

## Netlify setup

### Staging site
1. Log in to [netlify.com](https://netlify.com)
2. New site → Import from Git → connect your GitHub repo
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Note the **Site ID** (Site settings → General)

### Production site
Create a second Netlify site for production.

### Netlify auth token
1. Netlify → User settings → Applications → Personal access tokens
2. Generate a new token and note it down

---

## GitHub repository secrets

In your GitHub repo → Settings → Secrets and variables → Actions, add:

| Secret name | Where to find it |
|---|---|
| `SUPABASE_ACCESS_TOKEN` | supabase.com → Account → Access tokens |
| `SUPABASE_STAGING_PROJECT_REF` | Supabase staging project settings |
| `SUPABASE_STAGING_DB_PASSWORD` | Password you set when creating staging project |
| `STAGING_VITE_SUPABASE_URL` | Supabase staging API URL |
| `STAGING_VITE_SUPABASE_ANON_KEY` | Supabase staging anon key |
| `STAGING_SUPABASE_SERVICE_ROLE_KEY` | Supabase staging service role key |
| `STAGING_URL` | Your Netlify staging URL |
| `NETLIFY_AUTH_TOKEN` | Netlify personal access token |
| `NETLIFY_STAGING_SITE_ID` | Netlify staging site ID |
| `SUPABASE_PRODUCTION_PROJECT_REF` | Supabase production project settings |
| `SUPABASE_PRODUCTION_DB_PASSWORD` | Password you set when creating production project |
| `PRODUCTION_VITE_SUPABASE_URL` | Supabase production API URL |
| `PRODUCTION_VITE_SUPABASE_ANON_KEY` | Supabase production anon key |
| `PRODUCTION_SUPABASE_SERVICE_ROLE_KEY` | Supabase production service role key |
| `PRODUCTION_URL` | Your Netlify production URL |
| `NETLIFY_PRODUCTION_SITE_ID` | Netlify production site ID |

---

## GitHub Environment: production

To require manual approval before production deploys:

1. GitHub repo → Settings → Environments → New environment
2. Name it `production`
3. Add yourself as a required reviewer
4. The production workflow will pause and wait for your approval before touching the production database or app

---

## Security notes

- `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are embedded in the browser bundle — they are visible to anyone who inspects your site. This is safe for v0.1.0 because there is no authentication.
- The service role key bypasses all database security and must NEVER appear in frontend code. It is used only by the E2E tests running in GitHub Actions to clean up test data.
- All `.env.*` files (except `.env.*.example`) are in `.gitignore` — never commit real credentials.
