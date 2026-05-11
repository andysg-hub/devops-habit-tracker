# Release Process

A step-by-step guide for shipping a feature from idea to production.

---

## Step 1 — Create a feature branch

```bash
git checkout develop
git pull origin develop
git checkout -b feature/add-delete-habit
```

## Step 2 — Write your code and tests

Write the feature, then write or generate tests for each acceptance criterion.

Run tests locally as you go:
```bash
npm run test:watch        # instant feedback while coding
npm run test:e2e          # browser tests when the feature feels ready
```

## Step 3 — Commit your changes

```bash
git add src/components/HabitItem.tsx
git add src/tests/HabitItem.test.tsx
git add e2e/delete-habit.spec.ts
git commit -m "feat: add delete habit button with confirmation"
```

## Step 4 — Push the feature branch

```bash
git push -u origin feature/add-delete-habit
```

## Step 5 — Open a Pull Request into develop

On GitHub, open a PR from `feature/add-delete-habit` into `develop`.

GitHub Actions will automatically run PR checks. You will see:
- Lint ✓
- TypeScript ✓
- Unit tests ✓
- Mocked E2E ✓

The PR cannot be merged until all checks pass.

## Step 6 — Merge to develop

Once checks pass and any reviewer has approved, merge the PR.

This automatically triggers the staging deployment workflow:
- Supabase migrations are applied to staging
- App is deployed to Netlify staging
- Full Playwright suite runs against the real staging URL

## Step 7 — Verify staging

Visit your staging URL and check the feature works as expected. The automated E2E tests will have already verified the core flows — use this step for exploratory testing and edge cases.

## Step 8 — Merge develop into main

```bash
git checkout main
git pull origin main
git merge develop
git push origin main
```

## Step 9 — Create a version tag

```bash
git tag v0.2.0
git push origin v0.2.0
```

This triggers the production deployment workflow.

## Step 10 — Approve the production deployment

In GitHub → Actions → Deploy to Production, a manual approval step is required. Review and approve.

## Step 11 — Production deploy completes

- Supabase migrations applied to production
- App deployed to Netlify production
- Full E2E suite runs against production URL
- GitHub Release created automatically

## Step 12 — Update CHANGELOG

Add an entry to `CHANGELOG.md` describing what was shipped:

```markdown
## v0.2.0 — 2026-05-15

### Added
- Delete a habit button with confirmation dialog
```

Commit and push this to `develop` (and eventually merge to `main`).

---

## Summary table

| Need | Tool |
|---|---|
| Product ideas | GitHub Issues |
| Prioritised backlog | GitHub Projects |
| Feature status | GitHub Projects |
| Release planning | GitHub Milestones |
| What shipped in each release | GitHub Releases |
| Code-level history | CHANGELOG.md |
| Code changes | Pull Requests |
