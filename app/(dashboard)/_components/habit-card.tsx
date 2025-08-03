import { toggleHabitCompletion, deleteHabit } from "@/actions/habits";
import { HabitWithDetails } from "./habit-list";
import { FaTrash, FaEdit } from "react-icons/fa"; // Optional: for icons

interface HabitCardProps {
  habit: HabitWithDetails;
}

export const HabitCard = ({ habit }: HabitCardProps) => {
  // Weekly completion view
  const weeklyView = habit.weeklyCompletions.map((completed, index) => (
    <div
      key={index}
      className={`w-5 h-5 rounded-sm ${completed ? "bg-green-500" : "bg-gray-700"
        }`}
    ></div>
  ));

  return (
    <div className="bg-gray-800 rounded-lg p-5 flex flex-col justify-between shadow-lg hover:shadow-cyan-500/10 transition-shadow duration-300">
      <div>
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-gray-100">{habit.name}</h3>
          <div className="flex items-center gap-2">
            {/* --- EDIT BUTTON (Placeholder) --- */}
            <button className="text-gray-400 hover:text-cyan-400 transition-colors">
              <FaEdit />
            </button>

            {/* --- DELETE BUTTON wrapped in a form --- */}
            <form action={deleteHabit}>
              <input type="hidden" name="habitId" value={habit.id} />
              <button type="submit" className="text-gray-400 hover:text-red-500 transition-colors">
                <FaTrash />
              </button>
            </form>
          </div>
        </div>

        <p className="text-gray-400 text-sm mb-4 min-h-[40px]">
          {habit.description || "No description."}
        </p>

        <div className="flex justify-start gap-1.5 mb-4">{weeklyView}</div>

        <p className="text-sm text-cyan-400 font-semibold">
          Current Streak: {habit.currentStreak} days
        </p>
      </div>

      <div className="mt-5">
        {/* --- TOGGLE COMPLETION BUTTON wrapped in a form --- */}
        <form action={toggleHabitCompletion} className="w-full">
          <input type="hidden" name="habitId" value={habit.id} />
          <button
            type="submit"
            className={`w-full px-4 py-2 text-md font-semibold rounded-md transition-all duration-300 ${habit.isCompletedToday
                ? "bg-green-600 hover:bg-green-700 text-white shadow-green-500/20 shadow-lg"
                : "bg-gray-700 hover:bg-cyan-600 text-gray-200 hover:text-white"
              }`}
          >
            {habit.isCompletedToday ? "Completed Today!" : "Mark as Done"}
          </button>
        </form>
      </div>
    </div>
  );
};