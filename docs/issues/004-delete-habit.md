# Issue 004: Delete a habit (learning exercise)

This is your hands-on exercise to practice the full DevOps loop end to end.

---

## User story

As a user, I want to delete a habit so that I can remove habits I no longer want to track.

## Acceptance criteria

- [ ] User can see a delete button on each habit
- [ ] User can click delete to remove a habit
- [ ] The habit is immediately removed from the list
- [ ] The habit is deleted from Supabase
- [ ] Deletion persists after page reload

## Test mapping

| Acceptance Criterion | Test Type | Test File | Automated |
|---|---|---|---|
| Delete button visible on each habit | Component | `src/tests/HabitItem.test.tsx` | No — implement this |
| Clicking delete removes the habit | Component | `src/tests/HabitItem.test.tsx` | No — implement this |
| Habit removed from list | Mocked E2E | `e2e/delete-habit.spec.ts` | No — implement this |
| Habit deleted from Supabase | Unit | `src/tests/habitsService.test.ts` | No — implement this |
| Deletion persists after reload | Real E2E | `e2e/delete-habit.staging.spec.ts` | No — implement this |

---

## Your exercise steps

1. **Write the Supabase service function** — add `deleteHabit(id: string)` to `src/services/habitsService.ts`

2. **Write the unit test first** — add tests in `src/tests/habitsService.test.ts` for the new function (they should fail at first — that's correct)

3. **Add the delete button** to `HabitItem.tsx`

4. **Wire it up** in `App.tsx` — call `deleteHabit` and remove the habit from state

5. **Write component tests** — add tests in `src/tests/HabitItem.test.tsx` for the delete button

6. **Write mocked E2E tests** — create `e2e/delete-habit.spec.ts`

7. **Write real E2E tests** — create `e2e/delete-habit.staging.spec.ts`

8. **Run all tests locally:**
   ```bash
   npm run test:all
   ```

9. **Create a feature branch and open a PR:**
   ```bash
   git checkout -b feature/delete-habit
   git add .
   git commit -m "feat: add delete habit button"
   git push -u origin feature/delete-habit
   ```

10. **Watch GitHub Actions run** — go to your repo → Actions and watch the PR checks

11. **Merge to develop** — staging deploys automatically, real E2E runs

12. **Tag a release:**
    ```bash
    git tag v0.2.0
    git push origin v0.2.0
    ```

13. **Approve production deploy** in GitHub Actions

14. **Update CHANGELOG.md** with the new feature

---

## Hint: the deleteHabit service function

```typescript
export async function deleteHabit(id: string): Promise<void> {
  const { error } = await supabase
    .from("habits")
    .delete()
    .eq("id", id);

  if (error) throw new Error(error.message);
}
```

Ask Claude to generate the tests from the acceptance criteria above once you've written the function.
