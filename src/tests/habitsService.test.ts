import { describe, it, expect, vi, beforeEach } from "vitest";
import { getHabits, addHabit, toggleComplete } from "../services/habitsService";

// Mock the entire supabase client so tests never touch a real database
vi.mock("../services/supabaseClient", () => ({
  supabase: {
    from: vi.fn(),
  },
}));

import { supabase } from "../services/supabaseClient";

const mockHabits = [
  { id: "1", title: "Drink water", completed_today: false, created_at: "2024-01-01T00:00:00Z" },
  { id: "2", title: "Read 10 pages", completed_today: true, created_at: "2024-01-01T00:01:00Z" },
];

beforeEach(() => {
  vi.clearAllMocks();
});

describe("getHabits", () => {
  it("returns the list of habits from Supabase", async () => {
    vi.mocked(supabase.from).mockReturnValue({
      select: vi.fn().mockReturnValue({
        order: vi.fn().mockResolvedValue({ data: mockHabits, error: null }),
      }),
    } as never);

    const result = await getHabits();
    expect(result).toEqual(mockHabits);
    expect(supabase.from).toHaveBeenCalledWith("habits");
  });

  it("returns an empty array when there are no habits", async () => {
    vi.mocked(supabase.from).mockReturnValue({
      select: vi.fn().mockReturnValue({
        order: vi.fn().mockResolvedValue({ data: null, error: null }),
      }),
    } as never);

    const result = await getHabits();
    expect(result).toEqual([]);
  });

  it("throws an error when Supabase returns an error", async () => {
    vi.mocked(supabase.from).mockReturnValue({
      select: vi.fn().mockReturnValue({
        order: vi.fn().mockResolvedValue({ data: null, error: { message: "DB error" } }),
      }),
    } as never);

    await expect(getHabits()).rejects.toThrow("DB error");
  });
});

describe("addHabit", () => {
  it("inserts a new habit and returns it", async () => {
    const newHabit = { id: "3", title: "Exercise", completed_today: false, created_at: "2024-01-01T00:02:00Z" };

    vi.mocked(supabase.from).mockReturnValue({
      insert: vi.fn().mockReturnValue({
        select: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({ data: newHabit, error: null }),
        }),
      }),
    } as never);

    const result = await addHabit("Exercise");
    expect(result).toEqual(newHabit);
    expect(supabase.from).toHaveBeenCalledWith("habits");
  });

  it("throws an error when the insert fails", async () => {
    vi.mocked(supabase.from).mockReturnValue({
      insert: vi.fn().mockReturnValue({
        select: vi.fn().mockReturnValue({
          single: vi.fn().mockResolvedValue({ data: null, error: { message: "Insert failed" } }),
        }),
      }),
    } as never);

    await expect(addHabit("Exercise")).rejects.toThrow("Insert failed");
  });
});

describe("toggleComplete", () => {
  it("updates the completed_today status for a habit", async () => {
    vi.mocked(supabase.from).mockReturnValue({
      update: vi.fn().mockReturnValue({
        eq: vi.fn().mockResolvedValue({ error: null }),
      }),
    } as never);

    await expect(toggleComplete("1", true)).resolves.toBeUndefined();
    expect(supabase.from).toHaveBeenCalledWith("habits");
  });

  it("throws an error when the update fails", async () => {
    vi.mocked(supabase.from).mockReturnValue({
      update: vi.fn().mockReturnValue({
        eq: vi.fn().mockResolvedValue({ error: { message: "Update failed" } }),
      }),
    } as never);

    await expect(toggleComplete("1", true)).rejects.toThrow("Update failed");
  });
});
