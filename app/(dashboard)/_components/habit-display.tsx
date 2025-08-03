'use client';

import { useSearchParams } from 'next/navigation';
import { useMemo } from 'react';
import { HabitList, HabitWithDetails } from './habit-list';
import { HabitControls } from './habit-controls';

interface HabitDisplayProps {
    initialHabits: HabitWithDetails[];
}

export function HabitDisplay({ initialHabits }: HabitDisplayProps) {
    const searchParams = useSearchParams();

    const sortedAndFilteredHabits = useMemo(() => {
        const sort = searchParams.get('sort') ?? 'newest';
        const filter = searchParams.get('filter');

        let processedHabits = [...initialHabits]; // Create a mutable copy

        // Apply sorting
        processedHabits.sort((a, b) => {
            switch (sort) {
                case 'oldest':
                    return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
                case 'name-asc':
                    return a.name.localeCompare(b.name);
                case 'name-desc':
                    return b.name.localeCompare(a.name);
                case 'newest':
                default:
                    return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
            }
        });

        // Apply filtering
        if (filter) {
            processedHabits = processedHabits.filter(habit => {
                if (filter === 'completed') return habit.isCompletedToday;
                if (filter === 'incomplete') return !habit.isCompletedToday;
                return true;
            });
        }

        return processedHabits;
    }, [initialHabits, searchParams]);

    return (
        <>
            <HabitControls />
            {sortedAndFilteredHabits.length > 0 ? (
                <HabitList habits={sortedAndFilteredHabits} />
            ) : (
                <div className="text-center bg-gray-800 border-2 border-dashed border-gray-600 rounded-lg p-12 mt-10">
                    <p className="text-xl font-medium text-gray-300">No Habits Found</p>
                    <p className="text-gray-400 mt-2">
                        Try adjusting your filters or create a new habit!
                    </p>
                </div>
            )}
        </>
    );
}