# Issue 003: Reject an empty habit title

## User story

As a user, I want the app to reject empty habit titles so that my habit list stays clean and meaningful.

## Acceptance criteria

- [ ] User cannot submit an empty habit title
- [ ] User cannot submit a whitespace-only title
- [ ] User sees a helpful validation message
- [ ] Empty habits are not added to the list
- [ ] Empty habits are not saved to Supabase

## Test mapping

| Acceptance Criterion | Test Type | Test File | Automated |
|---|---|---|---|
| Cannot submit empty title | Component | `src/tests/AddHabitForm.test.tsx` | Yes |
| Cannot submit whitespace-only title | Component | `src/tests/AddHabitForm.test.tsx` | Yes |
| Helpful validation message shown | Component | `src/tests/AddHabitForm.test.tsx` | Yes |
| Empty habits not added to list | Mocked E2E | `e2e/add-habit.spec.ts` | Yes |
| Empty habits not saved to Supabase | Unit | `src/tests/habitsService.test.ts` | Yes |
