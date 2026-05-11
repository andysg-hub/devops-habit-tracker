import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { AddHabitForm } from "../components/AddHabitForm";

describe("AddHabitForm", () => {
  it("renders the input and button", () => {
    render(<AddHabitForm onAddHabit={vi.fn()} />);
    expect(screen.getByLabelText(/habit title/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /add habit/i })).toBeInTheDocument();
  });

  it("calls onAddHabit with the entered title when submitted", async () => {
    const onAddHabit = vi.fn();
    render(<AddHabitForm onAddHabit={onAddHabit} />);

    await userEvent.type(screen.getByLabelText(/habit title/i), "Drink water");
    await userEvent.click(screen.getByRole("button", { name: /add habit/i }));

    expect(onAddHabit).toHaveBeenCalledWith("Drink water");
    expect(onAddHabit).toHaveBeenCalledTimes(1);
  });

  it("clears the input after a successful submission", async () => {
    render(<AddHabitForm onAddHabit={vi.fn()} />);
    const input = screen.getByLabelText(/habit title/i);

    await userEvent.type(input, "Drink water");
    await userEvent.click(screen.getByRole("button", { name: /add habit/i }));

    expect(input).toHaveValue("");
  });

  it("shows a validation error when submitted with an empty title", async () => {
    const onAddHabit = vi.fn();
    render(<AddHabitForm onAddHabit={onAddHabit} />);

    await userEvent.click(screen.getByRole("button", { name: /add habit/i }));

    expect(screen.getByText(/please enter a habit title/i)).toBeInTheDocument();
    expect(onAddHabit).not.toHaveBeenCalled();
  });

  it("shows a validation error when submitted with a whitespace-only title", async () => {
    const onAddHabit = vi.fn();
    render(<AddHabitForm onAddHabit={onAddHabit} />);

    await userEvent.type(screen.getByLabelText(/habit title/i), "   ");
    await userEvent.click(screen.getByRole("button", { name: /add habit/i }));

    expect(screen.getByText(/please enter a habit title/i)).toBeInTheDocument();
    expect(onAddHabit).not.toHaveBeenCalled();
  });

  it("disables the input and button when isLoading is true", () => {
    render(<AddHabitForm onAddHabit={vi.fn()} isLoading={true} />);
    expect(screen.getByLabelText(/habit title/i)).toBeDisabled();
    expect(screen.getByRole("button")).toBeDisabled();
  });
});
