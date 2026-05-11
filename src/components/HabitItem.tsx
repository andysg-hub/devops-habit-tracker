import { Habit } from "../services/habitsService";

interface HabitItemProps {
  habit: Habit;
  onToggleComplete: (id: string, completed: boolean) => void;
}

export function HabitItem({ habit, onToggleComplete }: HabitItemProps) {
  return (
    <li className={`habit-item ${habit.completed_today ? "completed" : ""}`}>
      <span className="habit-title">{habit.title}</span>
      {habit.completed_today ? (
        <span className="completed-badge">Completed today</span>
      ) : (
        <button
          onClick={() => onToggleComplete(habit.id, true)}
          className="complete-button"
        >
          Complete Today
        </button>
      )}
    </li>
  );
}
