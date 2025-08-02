// File: app/(dashboard)/dashboard/page.tsx

import { auth } from "@/auth";
import { PrismaClient } from "@prisma/client";
import { CreateHabitButton } from "../_components/create-habit-button";
import { HabitList, HabitWithCompletionsAndStreak } from "../_components/habit-list";
import { calculateStreak } from "@/lib/streak-calculator"; // Import the calculator

const prisma = new PrismaClient();

export default async function DashboardPage() {
  const session = await auth();
  const userId = session?.user?.id;

  // 1. Fetch all habits with all their completions
  const habitsWithAllCompletions = userId
    ? await prisma.habit.findMany({
        where: { userId: userId },
        include: {
          completions: {
            orderBy: { date: "desc" }, // Order completions for easier processing
          },
        },
        orderBy: { createdAt: "desc" },
      })
    : [];

  // 2. Augment each habit object with its current streak and today's completion status
  const habitsWithStreaks: HabitWithCompletionsAndStreak[] = habitsWithAllCompletions.map(habit => {
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);

    const isCompletedToday = habit.completions.some(
      c => new Date(c.date).setUTCHours(0, 0, 0, 0) === today.getTime()
    );

    return {
      ...habit,
      isCompletedToday,
      currentStreak: calculateStreak(habit.completions),
    };
  });

  return (
    <div className="p-4 sm:p-6 md:p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">
            Welcome, {session?.user?.name || "User"}!
          </h1>
          <p className="mt-1 text-lg text-gray-600">
            Here are your habits for today.
          </p>
        </div>
        <CreateHabitButton />
      </div>
      {habitsWithStreaks.length > 0 ? (
        <HabitList habits={habitsWithStreaks} />
      ) : (
        <div className="text-center text-gray-500 border-2 border-dashed rounded-lg p-12">
          <p className="text-lg font-medium">You have no habits yet.</p>
          <p>{`Click "New Habit" to get started!`}</p>
        </div>
      )}
    </div>
  );
}