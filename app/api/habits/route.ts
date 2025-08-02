// File: app/api/habits/route.ts

import { auth } from "@/auth";
import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";
import { z } from "zod";

const prisma = new PrismaClient();

// Define a schema for validating the request body using Zod
const createHabitSchema = z.object({
  name: z.string().min(1, "Name is required").max(100),
  description: z.string().max(255).optional(),
});

export async function POST(req: Request) {
  try {
    const session = await auth();

    // 1. Check if the user is authenticated
    if (!session?.user?.id) {
      return new NextResponse("Unauthenticated", { status: 401 });
    }

    const body = await req.json();

    // 2. Validate the request body
    const validation = createHabitSchema.safeParse(body);
    if (!validation.success) {
      return new NextResponse(validation.error.message, { status: 400 });
    }

    const { name, description } = validation.data;

    // 3. Create the new habit in the database
    const newHabit = await prisma.habit.create({
      data: {
        name,
        description,
        userId: session.user.id,
        // Default values, you can add these to the form later
        frequency: "daily",
        isPublic: false,
      },
    });

    // 4. Return the newly created habit
    return NextResponse.json(newHabit, { status: 201 });
  } catch (error) {
    console.error("[HABITS_POST_ERROR]", error);
    return new NextResponse("Internal Server Error", { status: 500 });
  }
}
