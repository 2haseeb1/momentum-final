'use client';

import { toggleHabitCompletion } from '@/actions/habits';

interface HabitToggleButtonProps {
    habitId: string;
    isCompletedToday: boolean;
}

export function HabitToggleButton({ habitId, isCompletedToday }: HabitToggleButtonProps) {
    return (
        <form action={toggleHabitCompletion}>
            <input type="hidden" name="habitId" value={habitId} />
            <button
                type="submit"
                className={`px-4 py-2 text-sm font-semibold rounded-md transition-colors ${isCompletedToday
                        ? 'bg-green-600 hover:bg-green-700 text-white'
                        : 'bg-gray-700 hover:bg-gray-600 text-gray-200'
                    }`}
            >
                {isCompletedToday ? 'Mark as Incomplete' : 'Mark as Done'}
            </button>
        </form>
    );
}