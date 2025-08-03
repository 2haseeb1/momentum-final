// app/(dashboard)/dashboard/page.tsx

import { auth } from "@/auth";
import { PrismaClient, Habit, Completion } from "@prisma/client";
import { CreateHabitButton } from "../_components/create-habit-button";
import { HabitWithDetails } from "../_components/habit-list";
import { calculateStreak } from "@/lib/streak-calculator";
import { HabitDisplay } from '../_components/habit-display'; // Import the client component

// This tells Next.js to always render this page dynamically.
export const dynamic = 'force-dynamic';

const prisma = new PrismaClient();

// Helper function to get the last 7 days for the weekly view
const getLast7Days = () => {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    d.setUTCHours(0, 0, 0, 0);
    days.push(d);
  }
  return days;
};

export default async function DashboardPage() {
  const session = await auth();
  const userId = session?.user?.id;

  // Fetch ALL habits without any server-side sorting or filtering
  const habitsWithAllCompletions = userId
    ? await prisma.habit.findMany({
      where: { userId: userId },
      include: { completions: { orderBy: { date: "desc" } } },
    })
    : [];

  // Process habits to calculate streaks and completion status
  const habitsWithDetails: HabitWithDetails[] = habitsWithAllCompletions.map((habit: Habit & { completions: Completion[] }) => {
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);

    // **FIXED:** Removed the redundant `.getTime()` call.
    // .setUTCHours() already returns a number (the timestamp).
    const completionDates = new Set(
      habit.completions.map((c: Completion) => new Date(c.date).setUTCHours(0, 0, 0, 0))
    );

    const isCompletedToday = completionDates.has(today.getTime());
    const last7Days = getLast7Days();
    const weeklyCompletions = last7Days.map(day => completionDates.has(day.getTime()));

    return {
      ...habit,
      isCompletedToday,
      currentStreak: calculateStreak(habit.completions),
      weeklyCompletions,
    };
  });

  return (
    <div className="bg-gray-900 text-white min-h-screen p-4 sm:p-6 md:p-8">
      <header className="flex items-center justify-between mb-8 border-b border-gray-700 pb-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-100">
            Welcome, {session?.user?.name || "User"}!
          </h1>
          <p className="mt-1 text-lg text-gray-400">
            Keep up the great work on your habits.
          </p>
        </div>
        <CreateHabitButton />
      </header>

      <main>
        {/* Pass all fetched habits to the client component for rendering */}
        <HabitDisplay initialHabits={habitsWithDetails} />
      </main>
    </div>
  );
}