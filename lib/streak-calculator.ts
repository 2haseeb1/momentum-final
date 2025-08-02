// File: lib/streak-calculator.ts

import { Completion } from "@prisma/client";

// A function to get a date normalized to midnight UTC
const getUTCDate = (date: Date): Date => {
  const newDate = new Date(date);
  newDate.setUTCHours(0, 0, 0, 0);
  return newDate;
};

export const calculateStreak = (completions: Completion[]): number => {
  if (completions.length === 0) {
    return 0;
  }

  // Create a Set of completion dates (as numbers) for quick lookups
  const completionDates = new Set(
    completions.map((c) => getUTCDate(c.date).getTime())
  );

  let currentStreak = 0;
  const today = getUTCDate(new Date());
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  // Check if today is completed. If not, the streak might have ended yesterday.
  if (completionDates.has(today.getTime())) {
    currentStreak++;
  } else if (!completionDates.has(yesterday.getTime())) {
    // If neither today nor yesterday is complete, the streak is 0.
    return 0;
  }

  // Start checking from yesterday backwards
  let currentDate = new Date(today);
  currentDate.setDate(currentDate.getDate() - currentStreak); // Start from day before last completion

  while (true) {
    const previousDay = new Date(currentDate);
    previousDay.setDate(previousDay.getDate() - 1);

    if (completionDates.has(previousDay.getTime())) {
      currentStreak++;
      currentDate = previousDay;
    } else {
      // The streak is broken
      break;
    }
  }

  return currentStreak;
};
