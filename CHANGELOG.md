# Changelog

All notable changes to this project will be documented in this file.

---

## v0.1.0 — 2026-05-10 — Initial DevOps MVP

### Added

- React + Vite + TypeScript front end
- Supabase `habits` table with migration committed to Git
- Add a new habit (with empty title validation)
- Mark a habit as completed today (with visual distinction)
- Local, staging, and production environment configuration
- GitHub Actions PR checks (lint, typecheck, unit tests, mocked E2E)
- GitHub Actions staging deployment with Supabase migration and full real E2E suite
- GitHub Actions production deployment with manual approval gate and full real E2E suite
- Playwright mocked E2E tests (no Supabase required locally or in CI)
- Playwright real E2E tests against deployed staging and production URLs
- Vitest unit tests for `habitsService`
- React Testing Library component tests for `AddHabitForm`, `HabitList`, `HabitItem`
- Netlify hosting with SPA redirect rules
- Acceptance-criteria-driven test documentation
- Docs: pipeline, release process, environment setup, test strategy, acceptance test matrix
