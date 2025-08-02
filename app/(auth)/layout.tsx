// app/(auth)/layout.tsx

import React from 'react';

// This component defines the layout for the authentication pages.
// It centers the content both vertically and horizontally.
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      {children}
    </div>
  );
}