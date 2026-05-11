import { Page } from "@playwright/test";
import { Habit } from "../../src/services/habitsService";

// In-memory store that the mock uses during a test
let mockHabits: Habit[] = [];

export function setMockHabits(habits: Habit[]) {
  mockHabits = [...habits];
}

export function getMockHabits(): Habit[] {
  return mockHabits;
}

// Call this in each mocked test to intercept all Supabase REST API calls
export async function interceptSupabase(page: Page) {
  // GET habits (getHabits)
  await page.route("**/rest/v1/habits*", async (route) => {
    const method = route.request().method();

    if (method === "GET") {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify(mockHabits),
      });
      return;
    }

    if (method === "POST") {
      const body = route.request().postDataJSON() as Partial<Habit>;
      const newHabit: Habit = {
        id: `mock-${Date.now()}`,
        title: body.title ?? "",
        completed_today: false,
        created_at: new Date().toISOString(),
      };
      mockHabits.push(newHabit);
      await route.fulfill({
        status: 201,
        contentType: "application/json",
        body: JSON.stringify(newHabit),
      });
      return;
    }

    if (method === "PATCH") {
      const url = route.request().url();
      const idMatch = url.match(/id=eq\.([^&]+)/);
      if (idMatch) {
        const id = idMatch[1];
        const body = route.request().postDataJSON() as Partial<Habit>;
        mockHabits = mockHabits.map((h) =>
          h.id === id ? { ...h, ...body } : h
        );
      }
      await route.fulfill({ status: 204, body: "" });
      return;
    }

    await route.continue();
  });
}
