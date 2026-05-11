# Issue 001: Add a new habit

## User story

As a user, I want to add a new habit so that I can track it each day.

## Acceptance criteria

- [ ] User can enter a habit title
- [ ] User can click "Add Habit"
- [ ] The new habit appears in the habit list
- [ ] Empty habit titles are rejected with a helpful error message
- [ ] Habit is saved to Supabase

## Test mapping

| Acceptance Criterion | Test Type | Test File | Automated |
|---|---|---|---|
| User can enter a habit title | Component | `src/tests/AddHabitForm.test.tsx` | Yes |
| User can click "Add Habit" | Component | `src/tests/AddHabitForm.test.tsx` | Yes |
| New habit appears in list | Mocked E2E | `e2e/add-habit.spec.ts` | Yes |
| Empty titles are rejected | Component | `src/tests/AddHabitForm.test.tsx` | Yes |
| Empty titles are rejected | Mocked E2E | `e2e/add-habit.spec.ts` | Yes |
| Habit is saved to Supabase | Unit | `src/tests/habitsService.test.ts` | Yes |
| Habit persists after reload | Real E2E | `e2e/add-habit.staging.spec.ts` | Yes |
