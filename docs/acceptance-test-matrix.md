# Acceptance Test Matrix

Traceability from GitHub Issue → Acceptance Criterion → Automated Test.

---

## Issue 001 — Add a new habit

| Acceptance Criterion | Test Type | Test File | Automated | Status |
|---|---|---|---|---|
| User can enter a habit title | Component | `src/tests/AddHabitForm.test.tsx` | Yes | Passing |
| User can click "Add Habit" | Component | `src/tests/AddHabitForm.test.tsx` | Yes | Passing |
| The new habit appears in the habit list | Mocked E2E | `e2e/add-habit.spec.ts` | Yes | Passing |
| Empty habit titles are rejected | Component | `src/tests/AddHabitForm.test.tsx` | Yes | Passing |
| Empty habit titles are rejected | Mocked E2E | `e2e/add-habit.spec.ts` | Yes | Passing |
| Habit is saved to Supabase | Unit | `src/tests/habitsService.test.ts` | Yes | Passing |
| Habit persists after page reload | Real E2E | `e2e/add-habit.staging.spec.ts` | Yes | Passing |

---

## Issue 002 — Mark a habit as completed today

| Acceptance Criterion | Test Type | Test File | Automated | Status |
|---|---|---|---|---|
| User can see a list of habits | Component | `src/tests/HabitList.test.tsx` | Yes | Passing |
| User can click "Complete Today" | Component | `src/tests/HabitItem.test.tsx` | Yes | Passing |
| The habit status changes to completed | Mocked E2E | `e2e/complete-habit.spec.ts` | Yes | Passing |
| Completed habits are visually distinct | Component | `src/tests/HabitItem.test.tsx` | Yes | Passing |
| Completed habits are visually distinct | Mocked E2E | `e2e/complete-habit.spec.ts` | Yes | Passing |
| Completion status is saved to Supabase | Unit | `src/tests/habitsService.test.ts` | Yes | Passing |
| Completion status persists after page reload | Real E2E | `e2e/complete-habit.staging.spec.ts` | Yes | Passing |

---

## Issue 003 — Reject an empty habit title

| Acceptance Criterion | Test Type | Test File | Automated | Status |
|---|---|---|---|---|
| User cannot submit an empty habit | Component | `src/tests/AddHabitForm.test.tsx` | Yes | Passing |
| User sees a helpful validation message | Component | `src/tests/AddHabitForm.test.tsx` | Yes | Passing |
| Whitespace-only title is also rejected | Component | `src/tests/AddHabitForm.test.tsx` | Yes | Passing |
| Empty habits are not added to the list | Mocked E2E | `e2e/add-habit.spec.ts` | Yes | Passing |
| Empty habits are not saved to Supabase | Unit | `src/tests/habitsService.test.ts` | Yes | Passing |

---

## Issue 004 — Delete a habit (learning exercise)

| Acceptance Criterion | Test Type | Test File | Automated | Status |
|---|---|---|---|---|
| User can see a delete button on each habit | Component | `src/tests/HabitItem.test.tsx` | No | Not implemented |
| User can click delete to remove a habit | Component | `src/tests/HabitItem.test.tsx` | No | Not implemented |
| Habit is removed from the list | Mocked E2E | `e2e/delete-habit.spec.ts` | No | Not implemented |
| Habit is deleted from Supabase | Unit | `src/tests/habitsService.test.ts` | No | Not implemented |
| Deletion persists after page reload | Real E2E | `e2e/delete-habit.staging.spec.ts` | No | Not implemented |
