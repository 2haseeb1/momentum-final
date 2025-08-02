// ফাইলের অবস্থান: actions/habits.ts

"use server";

import { auth } from "@/auth";
import { PrismaClient } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { z } from "zod";

const prisma = new PrismaClient();

export async function toggleHabitCompletion(habitId: string) {
  const session = await auth();
  if (!session?.user?.id) {
    throw new Error("Unauthenticated: You must be logged in.");
  }
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  const existingCompletion = await prisma.completion.findFirst({
    where: { habitId: habitId, date: today },
  });
  if (existingCompletion) {
    await prisma.completion.delete({
      where: { id: existingCompletion.id },
    });
  } else {
    await prisma.completion.create({
      data: { habitId: habitId, date: today },
    });
  }
  revalidatePath("/dashboard");
}

const habitSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  description: z.string().max(255).optional(),
});

export async function createHabit(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthenticated");
  const validatedFields = habitSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
  });
  if (!validatedFields.success) throw new Error("Invalid form data.");

  await prisma.habit.create({
    data: {
      ...validatedFields.data,
      userId: session.user.id,
      frequency: "daily", // <-- সমাধান এখানে
    },
  });
  revalidatePath("/dashboard");
}

export async function editHabit(formData: FormData) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthenticated");
  const habitId = formData.get("habitId") as string;
  const validatedFields = habitSchema.safeParse({
    name: formData.get("name"),
    description: formData.get("description"),
  });
  if (!validatedFields.success) throw new Error("Invalid form data.");
  await prisma.habit.update({
    where: { id: habitId, userId: session.user.id },
    data: validatedFields.data,
  });
  revalidatePath("/dashboard");
}

export async function deleteHabit(habitId: string) {
  const session = await auth();
  if (!session?.user?.id) throw new Error("Unauthenticated");
  await prisma.habit.delete({
    where: { id: habitId, userId: session.user.id },
  });
  revalidatePath("/dashboard");
}
