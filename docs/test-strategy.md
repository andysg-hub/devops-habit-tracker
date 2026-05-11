# Test Strategy

This project uses four layers of testing, each with a different purpose.

---

## Why four layers?

Each layer catches a different category of problem at a different cost:

| Layer | Tool | Speed | What it catches |
|---|---|---|---|
| Unit tests | Vitest | Very fast | Logic bugs in service functions |
| Component tests | Vitest + RTL | Fast | UI rendering bugs, user interaction bugs |
| Mocked E2E | Playwright | Medium | Full user journey bugs (no DB needed) |
| Real E2E | Playwright | Slower | Deployment bugs, DB integration bugs |

Run fast tests constantly. Run slow tests deliberately and in CI.

---

## Layer 1: Unit tests

**File:** `src/tests/habitsService.test.ts`

**What they test:** The service functions that talk to Supabase — `getHabits`, `addHabit`, `toggleComplete`.

**How Supabase is handled:** `vi.mock("../services/supabaseClient")` replaces the real Supabase client with a fake. No network calls happen. Tests run in milliseconds.

**Run locally:**
```bash
npm run test
```

**What linting is:** ESLint checks your code for style issues and common mistakes before tests even run. It's not testing logic — it's checking that your code is written consistently.

**What TypeScript checking is:** `tsc --noEmit` checks that all your types are correct without building anything. It catches type mismatches that would crash at runtime.

---

## Layer 2: Component tests

**Files:** `src/tests/AddHabitForm.test.tsx`, `HabitList.test.tsx`, `HabitItem.test.tsx`

**What they test:** Individual React components in isolation. They render the component in a simulated browser (jsdom), simulate user actions like clicking and typing, and check that the DOM updates correctly.

**How Supabase is handled:** Not involved. Components receive data and callbacks as props — no DB calls.

**Run locally:**
```bash
npm run test
```

---

## Layer 3: Mocked E2E tests

**Files:** `e2e/add-habit.spec.ts`, `e2e/complete-habit.spec.ts`

**What they test:** Full user journeys in a real Chromium browser — open the app, type in the form, click buttons, check results appear.

**How Supabase is handled:** Playwright's `page.route()` intercepts all HTTP calls to the Supabase URL and returns mock JSON responses. The real Supabase is never contacted. You do not need `supabase start` to run these tests.

**Run locally:**
```bash
npm run test:e2e
```

**Run in CI:** GitHub Actions runs these on every PR. Same command, same mocks.

---

## Layer 4: Real E2E tests (post-deploy)

**Files:** `e2e/add-habit.staging.spec.ts`, `e2e/complete-habit.staging.spec.ts`

**What they test:** The same user journeys as the mocked tests, but against the real deployed app and real Supabase database.

**How test data is managed:** Each test creates habits with a `[E2E-TEST]` prefix. After each test, all rows with that prefix are deleted using the Supabase service role key. This keeps the staging database clean.

**Run locally (requires real Supabase staging credentials):**
```bash
STAGING_URL=https://your-staging.netlify.app \
VITE_SUPABASE_URL=https://your-project.supabase.co \
SUPABASE_SERVICE_ROLE_KEY=your-key \
npm run test:e2e:staging
```

**Run in CI:** GitHub Actions runs these automatically after every staging or production deployment.

---

## How acceptance criteria map to tests

Every feature in this project has a GitHub Issue with acceptance criteria. Each criterion maps to at least one test:

```
GitHub Issue (docs/issues/001-add-new-habit.md)
  └── AC: "User can enter a habit title"
        └── AddHabitForm.test.tsx: "renders the input"
  └── AC: "Empty habit titles are rejected"
        └── AddHabitForm.test.tsx: "shows a validation error when submitted with an empty title"
        └── add-habit.spec.ts: "empty habit title shows a validation error"
  └── AC: "Habit is saved to Supabase"
        └── habitsService.test.ts: "inserts a new habit and returns it"
        └── add-habit.staging.spec.ts: "habit persists after page reload"
```

See `docs/acceptance-test-matrix.md` for the full traceability matrix.

---

## What to do when a test fails

1. Read the failure message carefully — it tells you exactly which assertion failed
2. Run the specific test file to isolate the problem:
   ```bash
   npm run test -- src/tests/AddHabitForm.test.tsx
   npx playwright test e2e/add-habit.spec.ts --headed
   ```
3. The `--headed` flag opens a real browser window so you can watch Playwright click through the UI
4. Fix the code (or the test if the test is wrong)
5. Push — GitHub Actions will re-run automatically

**Never delete a failing test just to make CI green.** A failing test is telling you something real is broken.
