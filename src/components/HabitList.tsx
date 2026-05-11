import { Habit } from "../services/habitsService";
import { HabitItem } from "./HabitItem";

interface HabitListProps {
  habits: Habit[];
  onToggleComplete: (id: string, completed: boolean) => void;
}

export function HabitList({ habits, onToggleComplete }: HabitListProps) {
  if (habits.length === 0) {
    return <p className="empty-state">No habits yet. Add one above to get started!</p>;
  }

  return (
    <ul className="habit-list">
      {habits.map((habit) => (
        <HabitItem
          key={habit.id}
          habit={habit}
          onToggleComplete={onToggleComplete}
        />
      ))}
    </ul>
  );
}
