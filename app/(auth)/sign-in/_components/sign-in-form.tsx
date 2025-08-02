// app/(auth)/sign-in/_components/sign-in-form.tsx

'use client';

import { signIn } from 'next-auth/react';
import { FaGithub, FaGoogle } from 'react-icons/fa';
import { Button } from '@/components/ui/button'; // Assuming you have a button component

// This component renders the sign-in buttons for different providers.
export function SignInForm() {
  const handleSignIn = async (provider: 'google' | 'github') => {
    await signIn(provider, {
      // After signing in, the user will be redirected to their dashboard.
      callbackUrl: '/',
    });
  };

  return (
    <div className="space-y-4">
      <Button
        className="w-full flex items-center justify-center gap-2"
        variant="outline"
        onClick={() => handleSignIn('google')}
      >
        <FaGoogle className="w-5 h-5" />
        Sign in with Google
      </Button>
      <Button
        className="w-full flex items-center justify-center gap-2"
        variant="outline"
        onClick={() => handleSignIn('github')}
      >
        <FaGithub className="w-5 h-5" />
        Sign in with GitHub
      </Button>
    </div>
  );
}