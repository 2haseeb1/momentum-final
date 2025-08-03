/* eslint-disable @typescript-eslint/no-explicit-any */
// We can add the React import just in case, as it's a good safety measure.
import React from "react";

export const HabitLoader = () => {
  return (
    <div className="bg-gray-800 rounded-lg p-6 flex flex-col justify-between shadow-lg">
      <div className="animate-pulse">
        {/* Title and Description Skeletons */}
        <div className="h-6 bg-gray-700 rounded w-3/4 mb-2"></div>
        <div className="h-4 bg-gray-700 rounded w-1/2"></div>

        <div className="mt-8 space-y-4">
          {/* Streak Info Skeleton */}
          <div className="h-5 bg-gray-700 rounded w-1/3 mx-auto"></div>
          {/* Weekly Dots Skeleton */}
          <div className="flex justify-center gap-1.5">
            {Array.from({ length: 7 }).map((_: any, i: any) => (
              <div key={i} className="w-5 h-5 bg-gray-700 rounded-sm"></div>
            ))}
          </div>
        </div>

        {/* Button Skeleton */}
        <div className="mt-6 h-12 bg-gray-700 rounded-md"></div>
      </div>
    </div>
  );
};
