// app/(dashboard)/_components/habit-form-dialog.tsx

"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Habit } from "@prisma/client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createHabit, editHabit } from "@/actions/habits";

interface HabitFormDialogProps {
  children: React.ReactNode;
  habit?: Habit;
}

export const HabitFormDialog = ({ children, habit }: HabitFormDialogProps) => {
  const isEditMode = !!habit;
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleSubmit = (formData: FormData) => {
    startTransition(() => {
      const action = isEditMode ? editHabit(formData) : createHabit(formData);
      
      action
        .then(() => {
          toast.success(`Habit successfully ${isEditMode ? "updated" : "created"}!`);
          setOpen(false);
        })
        .catch((error) => {
          toast.error(error.message);
        });
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{isEditMode ? "Edit Habit" : "Create a New Habit"}</DialogTitle>
          <DialogDescription>
            {isEditMode
              ? "Update the details of your habit."
              : "What new good habit do you want to start building today?"}
          </DialogDescription>
        </DialogHeader>
        <form action={handleSubmit} className="space-y-4 py-2">
          {isEditMode && <input type="hidden" name="habitId" value={habit.id} />}
          <div className="space-y-2">
            <Label htmlFor="name">Habit Name</Label>
            <Input
              id="name"
              name="name"
              defaultValue={habit?.name ?? ""}
              placeholder="e.g., Read for 15 minutes"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description (Optional)</Label>
            <Input
              id="description"
              name="description"
              defaultValue={habit?.description ?? ""}
              placeholder="e.g., Read a book from my reading list"
            />
          </div>
          <DialogFooter>
            <Button type="submit" disabled={isPending}>
              {isPending
                ? isEditMode ? "Saving..." : "Creating..."
                : isEditMode ? "Save Changes" : "Create Habit"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};