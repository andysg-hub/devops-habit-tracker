import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { HabitItem } from "../components/HabitItem";
import { Habit } from "../services/habitsService";

const incompleteHabit: Habit = {
  id: "1",
  title: "Drink water",
  completed_today: false,
  created_at: "2024-01-01T00:00:00Z",
};

const completedHabit: Habit = {
  id: "2",
  title: "Read 10 pages",
  completed_today: true,
  created_at: "2024-01-01T00:01:00Z",
};

describe("HabitItem", () => {
  it("renders the habit title", () => {
    render(<HabitItem habit={incompleteHabit} onToggleComplete={vi.fn()} />);
    expect(screen.getByText("Drink water")).toBeInTheDocument();
  });

  it("shows a Complete Today button for an incomplete habit", () => {
    render(<HabitItem habit={incompleteHabit} onToggleComplete={vi.fn()} />);
    expect(screen.getByRole("button", { name: /complete today/i })).toBeInTheDocument();
  });

  it("calls onToggleComplete when Complete Today is clicked", async () => {
    const onToggleComplete = vi.fn();
    render(<HabitItem habit={incompleteHabit} onToggleComplete={onToggleComplete} />);

    await userEvent.click(screen.getByRole("button", { name: /complete today/i }));

    expect(onToggleComplete).toHaveBeenCalledWith("1", true);
  });

  it("shows a completed badge instead of a button for a completed habit", () => {
    render(<HabitItem habit={completedHabit} onToggleComplete={vi.fn()} />);
    expect(screen.getByText(/completed today/i)).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("applies the completed CSS class for a completed habit", () => {
    const { container } = render(
      <HabitItem habit={completedHabit} onToggleComplete={vi.fn()} />
    );
    expect(container.querySelector(".habit-item")).toHaveClass("completed");
  });

  it("does not apply the completed CSS class for an incomplete habit", () => {
    const { container } = render(
      <HabitItem habit={incompleteHabit} onToggleComplete={vi.fn()} />
    );
    expect(container.querySelector(".habit-item")).not.toHaveClass("completed");
  });
});
