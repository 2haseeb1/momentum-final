// File: app/(dashboard)/_components/habit-list.tsx

import { Completion, Habit } from "@prisma/client";
import { HabitCard } from "./habit-card";

// This new type includes all the data our card will need
export type HabitWithCompletionsAndStreak = Habit & {
  completions: Completion[];
  isCompletedToday: boolean;
  currentStreak: number;
};

interface HabitListProps {
  habits: HabitWithCompletionsAndStreak[];
}

export const HabitList = ({ habits }: HabitListProps) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {habits.map((habit) => (
        <HabitCard key={habit.id} habit={habit} />
      ))}
    </div>
  );
};