# Issue 002: Mark a habit as completed today

## User story

As a user, I want to mark a habit as completed today so that I can see my daily progress.

## Acceptance criteria

- [ ] User can see a list of habits
- [ ] User can click "Complete Today"
- [ ] The habit status changes to completed
- [ ] Completed habits are visually distinct from incomplete habits
- [ ] Completion status is saved to Supabase

## Test mapping

| Acceptance Criterion | Test Type | Test File | Automated |
|---|---|---|---|
| User can see a list of habits | Component | `src/tests/HabitList.test.tsx` | Yes |
| User can click "Complete Today" | Component | `src/tests/HabitItem.test.tsx` | Yes |
| Habit status changes to completed | Mocked E2E | `e2e/complete-habit.spec.ts` | Yes |
| Completed habits are visually distinct | Component | `src/tests/HabitItem.test.tsx` | Yes |
| Completed habits are visually distinct | Mocked E2E | `e2e/complete-habit.spec.ts` | Yes |
| Completion status is saved to Supabase | Unit | `src/tests/habitsService.test.ts` | Yes |
| Completion persists after reload | Real E2E | `e2e/complete-habit.staging.spec.ts` | Yes |
