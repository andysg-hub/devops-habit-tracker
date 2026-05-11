import { test, expect } from "@playwright/test";
import { interceptSupabase, setMockHabits } from "./helpers/mockSupabase";

test.beforeEach(async ({ page }) => {
  setMockHabits([]);
  await interceptSupabase(page);
});

test("user can add a new habit and see it in the list", async ({ page }) => {
  await page.goto("/");

  await page.getByLabel("Habit title").fill("Drink 8 glasses of water");
  await page.getByRole("button", { name: "Add Habit" }).click();

  await expect(page.getByText("Drink 8 glasses of water")).toBeVisible();
});

test("empty habit title shows a validation error and is not added", async ({ page }) => {
  await page.goto("/");

  await page.getByRole("button", { name: "Add Habit" }).click();

  await expect(page.getByText(/please enter a habit title/i)).toBeVisible();
  await expect(page.getByText(/no habits yet/i)).toBeVisible();
});

test("whitespace-only habit title is rejected", async ({ page }) => {
  await page.goto("/");

  await page.getByLabel("Habit title").fill("   ");
  await page.getByRole("button", { name: "Add Habit" }).click();

  await expect(page.getByText(/please enter a habit title/i)).toBeVisible();
});

test("input clears after a habit is added", async ({ page }) => {
  await page.goto("/");

  const input = page.getByLabel("Habit title");
  await input.fill("Morning run");
  await page.getByRole("button", { name: "Add Habit" }).click();

  await expect(input).toHaveValue("");
});

test("multiple habits can be added", async ({ page }) => {
  await page.goto("/");

  await page.getByLabel("Habit title").fill("Drink water");
  await page.getByRole("button", { name: "Add Habit" }).click();
  await expect(page.getByText("Drink water")).toBeVisible();

  await page.getByLabel("Habit title").fill("Read 10 pages");
  await page.getByRole("button", { name: "Add Habit" }).click();
  await expect(page.getByText("Read 10 pages")).toBeVisible();
});
