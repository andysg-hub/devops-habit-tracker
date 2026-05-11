import { useState } from "react";

interface AddHabitFormProps {
  onAddHabit: (title: string) => void;
  isLoading?: boolean;
}

export function AddHabitForm({ onAddHabit, isLoading = false }: AddHabitFormProps) {
  const [title, setTitle] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) {
      setError("Please enter a habit title");
      return;
    }
    setError("");
    onAddHabit(title.trim());
    setTitle("");
  }

  return (
    <form onSubmit={handleSubmit} className="add-habit-form">
      <div className="form-group">
        <label htmlFor="habit-title">Habit title</label>
        <input
          id="habit-title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g. Drink 8 glasses of water"
          disabled={isLoading}
        />
      </div>
      {error && <p className="error-message">{error}</p>}
      <button type="submit" disabled={isLoading}>
        {isLoading ? "Adding…" : "Add Habit"}
      </button>
    </form>
  );
}
