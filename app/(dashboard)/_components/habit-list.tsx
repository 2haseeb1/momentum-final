// File: app/(dashboard)/_components/habit-list.tsx

import { Habit, Completion } from "@prisma/client";
import { HabitCard } from "./habit-card";

// --- NEW: Updated type definition ---
export type HabitWithDetails = Habit & {
  completions: Completion[];
  isCompletedToday: boolean;
  currentStreak: number;
  weeklyCompletions: boolean[]; // Array of booleans for the last 7 days
};

interface HabitListProps {
  habits: HabitWithDetails[];
}

export const HabitList = ({ habits }: HabitListProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {habits.map((habit) => (
        <HabitCard key={habit.id} habit={habit} />
      ))}
    </div>
  );
};
