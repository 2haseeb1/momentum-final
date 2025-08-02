// app/page.tsx

import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button"; // Assuming you have a button component

export default async function HomePage() {
  // --- ডিবাগিং-এর জন্য এই কোডটি যোগ করা হয়েছে ---
  // এটি সার্ভার-সাইডে রান হবে এবং আপনার টার্মিনালে আউটপুট দেখাবে।
  console.log(
    "Verifying environment variable on the server: GOOGLE_CLIENT_ID =",
    process.env.GOOGLE_CLIENT_ID
  );
  // ----------------------------------------------------

  const session = await auth();

  // If the user is authenticated, redirect them to their dashboard.
  if (session?.user) {
    redirect("/dashboard");
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50 text-center p-4">
      <div className="max-w-2xl">
        <h1 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl">
          Build Habits, Gain <span className="text-primary">Momentum</span>
        </h1>
        <p className="mt-6 text-lg leading-8 text-gray-600">
          Join a community of like-minded individuals focused on
          self-improvement. Track your progress, stay motivated, and achieve
          your goals with friends.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Button asChild>
            <Link href="/sign-up">Get Started for Free</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/sign-in">Sign In</Link>
          </Button>
        </div>
      </div>
    </main>
  );
}
