import { useEffect, useState } from "react";
import { AddHabitForm } from "./components/AddHabitForm";
import { HabitList } from "./components/HabitList";
import { Habit, addHabit, getHabits, toggleComplete } from "./services/habitsService";
import "./index.css";

export default function App() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    getHabits()
      .then(setHabits)
      .catch(() => setError("Failed to load habits. Check your Supabase connection."))
      .finally(() => setLoading(false));
  }, []);

  async function handleAddHabit(title: string) {
    setAdding(true);
    try {
      const newHabit = await addHabit(title);
      setHabits((prev) => [...prev, newHabit]);
    } catch {
      setError("Failed to add habit. Please try again.");
    } finally {
      setAdding(false);
    }
  }

  async function handleToggleComplete(id: string, completed: boolean) {
    try {
      await toggleComplete(id, completed);
      setHabits((prev) =>
        prev.map((h) => (h.id === id ? { ...h, completed_today: completed } : h))
      );
    } catch {
      setError("Failed to update habit. Please try again.");
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>DevOps Habit Tracker</h1>
        <p className="subtitle">Track your daily habits. Ship great software.</p>
      </header>

      <main className="app-main">
        <section className="add-section">
          <h2>Add a new habit</h2>
          <AddHabitForm onAddHabit={handleAddHabit} isLoading={adding} />
        </section>

        <section className="list-section">
          <h2>Your habits</h2>
          {error && <p className="error-message">{error}</p>}
          {loading ? (
            <p className="loading">Loading habits…</p>
          ) : (
            <HabitList habits={habits} onToggleComplete={handleToggleComplete} />
          )}
        </section>
      </main>
    </div>
  );
}
