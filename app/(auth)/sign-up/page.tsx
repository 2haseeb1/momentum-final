// app/(auth)/sign-up/page.tsx

import { SignUpForm } from './_components/sign-up-form';

// The main component for the sign-up page.
// It renders the SignUpForm inside a styled card.
export default function SignUpPage() {
  return (
    <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900">Join Momentum</h1>
        <p className="mt-2 text-sm text-gray-600">
          Start building good habits with friends today.
        </p>
      </div>
      <SignUpForm />
    </div>
  );
}