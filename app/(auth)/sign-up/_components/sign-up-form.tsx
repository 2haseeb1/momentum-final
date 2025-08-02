// app/(auth)/sign-up/_components/sign-up-form.tsx

'use client';

import { signIn } from 'next-auth/react';
import { FaGithub, FaGoogle } from 'react-icons/fa';
import { Button } from '@/components/ui/button'; // Assuming you have a button component

// This component renders the sign-up buttons.
// The underlying `signIn` function will create a new user if one doesn't exist.
export function SignUpForm() {
  const handleSignUp = async (provider: 'google' | 'github') => {
    await signIn(provider, {
      // After signing up, the user will be redirected to their dashboard.
      callbackUrl: '/',
    });
  };

  return (
    <div className="space-y-4">
      <Button
        className="w-full flex items-center justify-center gap-2"
        variant="outline"
        onClick={() => handleSignUp('google')}
      >
        <FaGoogle className="w-5 h-5" />
        Sign up with Google
      </Button>
      <Button
        className="w-full flex items-center justify-center gap-2"
        variant="outline"
        onClick={() => handleSignUp('github')}
      >
        <FaGithub className="w-5 h-5" />
        Sign up with GitHub
      </Button>
    </div>
  );
}