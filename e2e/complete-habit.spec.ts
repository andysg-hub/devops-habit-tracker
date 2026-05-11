import { test, expect } from "@playwright/test";
import { interceptSupabase, setMockHabits } from "./helpers/mockSupabase";

const seedHabits = [
  { id: "1", title: "Drink water", completed_today: false, created_at: "2024-01-01T00:00:00Z" },
  { id: "2", title: "Read 10 pages", completed_today: true, created_at: "2024-01-01T00:01:00Z" },
];

test.beforeEach(async ({ page }) => {
  setMockHabits(seedHabits);
  await interceptSupabase(page);
});

test("user can see the list of habits", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByText("Drink water")).toBeVisible();
  await expect(page.getByText("Read 10 pages")).toBeVisible();
});

test("incomplete habits show a Complete Today button", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("button", { name: "Complete Today" })).toBeVisible();
});

test("user can mark a habit as completed", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: "Complete Today" }).click();

  // Button should disappear and completed badge should appear
  await expect(page.getByRole("button", { name: "Complete Today" })).not.toBeVisible();
  await expect(page.getByText("Completed today").first()).toBeVisible();
});

test("completed habits show a completed badge instead of button", async ({ page }) => {
  await page.goto("/");

  // "Read 10 pages" starts as completed — should show badge, not button
  const completedBadges = page.getByText("Completed today");
  await expect(completedBadges).toHaveCount(1);
});

test("completed habits have a distinct visual style", async ({ page }) => {
  await page.goto("/");

  // Mark "Drink water" as complete
  await page.getByRole("button", { name: "Complete Today" }).click();

  // Both habits should now have the completed class
  const completedItems = page.locator(".habit-item.completed");
  await expect(completedItems).toHaveCount(2);
});
