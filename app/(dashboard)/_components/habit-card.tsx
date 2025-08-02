// File: app/(dashboard)/_components/habit-card.tsx

"use client";

import { useTransition } from "react";
import { toast } from "sonner";
import { Edit, Loader2, MoreVertical, Trash, Flame } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

import { HabitWithCompletionsAndStreak } from "./habit-list";
import { HabitFormDialog } from "./habit-form-dialog";
import { toggleHabitCompletion, deleteHabit } from "@/actions/habits";

interface HabitCardProps {
  habit: HabitWithCompletionsAndStreak;
}

export const HabitCard = ({ habit }: HabitCardProps) => {
  const [isPending, startTransition] = useTransition();

  const handleCompleteClick = () => {
    startTransition(() => {
      toggleHabitCompletion(habit.id)
        .then(() => {
          const action = habit.isCompletedToday ? "incomplete" : "complete";
          toast.success(`Habit "${habit.name}" marked as ${action}!`);
        })
        .catch((error) => toast.error(error.message));
    });
  };

  const handleDelete = () => {
    startTransition(() => {
      deleteHabit(habit.id)
        .then(() => toast.success(`Habit "${habit.name}" deleted.`))
        .catch((error) => toast.error(error.message));
    });
  };

  const buttonStyles = habit.isCompletedToday
    ? "border-green-500 bg-green-500 text-white hover:bg-green-600 hover:border-green-600"
    : "border-gray-200 text-gray-300 hover:border-green-500 hover:text-green-500";

  return (
    <div className="bg-white rounded-lg border shadow-sm flex flex-col p-4">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1 min-w-0">
          <h3 className="font-bold text-lg truncate" title={habit.name}>{habit.name}</h3>
          {habit.description && (
            <p className="text-sm text-muted-foreground mt-1 truncate" title={habit.description}>
              {habit.description}
            </p>
          )}
        </div>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="h-8 w-8 flex-shrink-0">
              <MoreVertical className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <HabitFormDialog habit={habit}>
              <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                <Edit className="mr-2 h-4 w-4" />
                Edit
              </DropdownMenuItem>
            </HabitFormDialog>
            <DropdownMenuSeparator />
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <DropdownMenuItem
                  onSelect={(e) => e.preventDefault()}
                  className="text-red-500 focus:text-red-500"
                >
                  <Trash className="mr-2 h-4 w-4" />
                  Delete
                </DropdownMenuItem>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    {`This action cannot be undone. This will permanently delete the
                    "{habit.name}" habit and all of its completion data.`}
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={handleDelete} disabled={isPending}>
                    {isPending ? "Deleting..." : "Confirm Delete"}
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex-grow flex items-center justify-center text-center">
        {habit.currentStreak > 0 ? (
          <div className="flex items-center gap-2">
            <Flame className="h-8 w-8 text-orange-500" />
            <div className="flex flex-col">
              <span className="text-2xl font-bold">{habit.currentStreak}</span>
              <span className="text-sm text-muted-foreground -mt-1">
                day streak
              </span>
            </div>
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">No streak yet. Complete it today!</p>
        )}
      </div>

      <div className="mt-4 flex items-center justify-center">
        <button
          onClick={handleCompleteClick}
          disabled={isPending}
          aria-label={`Mark ${habit.name} as complete`}
          className={`h-16 w-16 rounded-full border-4 transition-colors duration-200 flex items-center justify-center ${buttonStyles}`}
        >
          {isPending ? (
            <Loader2 className="h-8 w-8 animate-spin" />
          ) : (
            <span className="text-3xl font-bold select-none">✓</span>
          )}
        </button>
      </div>
    </div>
  );
};