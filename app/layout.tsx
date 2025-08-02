// app/layout.tsx

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SessionProvider } from "next-auth/react";
import { auth } from "@/auth";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner"; // A component for showing notifications

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Momentum - Social Habit Tracker",
  description: "Build and track habits with your friends for accountability and motivation.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const session = await auth();

  return (
    <SessionProvider session={session}>
      <html lang="en">
        <body className={inter.className}>
          {children}
          <Toaster />
        </body>
      </html>
    </SessionProvider>
  );
}