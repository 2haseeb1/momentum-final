// app/(auth)/sign-in/page.tsx

import { SignInForm } from './_components/sign-in-form';

// The main component for the sign-in page.
// It renders the SignInForm inside a styled card.
export default function SignInPage() {
  return (
    <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-lg shadow-md">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900">Welcome Back!</h1>
        <p className="mt-2 text-sm text-gray-600">
          Sign in to track your habits and continue your momentum.
        </p>
      </div>
      <SignInForm />
    </div>
  );
}