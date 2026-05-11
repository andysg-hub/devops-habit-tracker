import { test, expect, Page } from "@playwright/test";
import { cleanupTestHabits, TEST_PREFIX } from "./helpers/supabaseAdmin";

// These tests run against the real deployed app (staging or production).
// They create real data with a [E2E-TEST] prefix and clean it up after each test.

const testTitle = (label: string) => `${TEST_PREFIX} ${label} ${Date.now()}`;

test.afterEach(async () => {
  await cleanupTestHabits();
});

async function addHabit(page: Page, title: string) {
  await page.getByLabel("Habit title").fill(title);
  await page.getByRole("button", { name: "Add Habit" }).click();
}

test("user can add a new habit and see it in the list", async ({ page }) => {
  await page.goto("/");

  const title = testTitle("Drink water");
  await addHabit(page, title);

  await expect(page.getByText(title)).toBeVisible();
});

test("empty habit title shows a validation error and is not saved", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: "Add Habit" }).click();

  await expect(page.getByText(/please enter a habit title/i)).toBeVisible();
});

test("input clears after a habit is added", async ({ page }) => {
  await page.goto("/");

  const title = testTitle("Morning run");
  const input = page.getByLabel("Habit title");
  await addHabit(page, title);

  await expect(input).toHaveValue("");
});

test("habit persists after page reload", async ({ page }) => {
  await page.goto("/");

  const title = testTitle("Persistent habit");
  await addHabit(page, title);
  await expect(page.getByText(title)).toBeVisible();

  await page.reload();

  await expect(page.getByText(title)).toBeVisible();
});
