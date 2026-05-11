import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { HabitList } from "../components/HabitList";
import { Habit } from "../services/habitsService";

const habits: Habit[] = [
  { id: "1", title: "Drink water", completed_today: false, created_at: "2024-01-01T00:00:00Z" },
  { id: "2", title: "Read 10 pages", completed_today: true, created_at: "2024-01-01T00:01:00Z" },
];

describe("HabitList", () => {
  it("renders all habits", () => {
    render(<HabitList habits={habits} onToggleComplete={vi.fn()} />);
    expect(screen.getByText("Drink water")).toBeInTheDocument();
    expect(screen.getByText("Read 10 pages")).toBeInTheDocument();
  });

  it("shows an empty state message when there are no habits", () => {
    render(<HabitList habits={[]} onToggleComplete={vi.fn()} />);
    expect(screen.getByText(/no habits yet/i)).toBeInTheDocument();
  });

  it("renders a Complete Today button for each incomplete habit", () => {
    render(<HabitList habits={habits} onToggleComplete={vi.fn()} />);
    const buttons = screen.getAllByRole("button", { name: /complete today/i });
    expect(buttons).toHaveLength(1);
  });

  it("renders a completed badge for each completed habit", () => {
    render(<HabitList habits={habits} onToggleComplete={vi.fn()} />);
    expect(screen.getByText(/completed today/i)).toBeInTheDocument();
  });
});
