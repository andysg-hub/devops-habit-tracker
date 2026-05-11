import { test, expect, Page } from "@playwright/test";
import { cleanupTestHabits, TEST_PREFIX } from "./helpers/supabaseAdmin";

test.afterEach(async () => {
  await cleanupTestHabits();
});

async function addHabit(page: Page, title: string) {
  await page.getByLabel("Habit title").fill(title);
  await page.getByRole("button", { name: "Add Habit" }).click();
  await expect(page.getByText(title)).toBeVisible();
}

test("user can mark a habit as completed and the status persists", async ({ page }) => {
  await page.goto("/");

  const title = `${TEST_PREFIX} Complete me ${Date.now()}`;
  await addHabit(page, title);

  // Find the habit item and click Complete Today
  const habitItem = page.locator(".habit-item", { hasText: title });
  await habitItem.getByRole("button", { name: "Complete Today" }).click();

  // Badge appears, button gone
  await expect(habitItem.getByText("Completed today")).toBeVisible();
  await expect(habitItem.getByRole("button", { name: "Complete Today" })).not.toBeVisible();

  // Reload to confirm it persisted in Supabase
  await page.reload();
  const reloadedItem = page.locator(".habit-item", { hasText: title });
  await expect(reloadedItem.getByText("Completed today")).toBeVisible();
});

test("completed habits have a visually distinct style", async ({ page }) => {
  await page.goto("/");

  const title = `${TEST_PREFIX} Visual style ${Date.now()}`;
  await addHabit(page, title);

  const habitItem = page.locator(".habit-item", { hasText: title });
  await expect(habitItem).not.toHaveClass(/completed/);

  await habitItem.getByRole("button", { name: "Complete Today" }).click();
  await expect(habitItem).toHaveClass(/completed/);
});
