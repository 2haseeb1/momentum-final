// auth.ts

import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import { PrismaClient } from "@prisma/client";
import Google from "next-auth/providers/google";
import GitHub from "next-auth/providers/github";

const prisma = new PrismaClient();

export const { handlers, auth, signIn, signOut } = NextAuth({
  adapter: PrismaAdapter(prisma),
  providers: [
    // --- Google Provider-কে সরাসরি কনফিগার করা হয়েছে ---
    // এটি নিশ্চিত করে যে Auth.js সঠিক এনভায়রনমেন্ট ভ্যারিয়েবলগুলো পড়ছে।
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),

    // --- GitHub Provider-কেও একই ভাবে কনফিগার করা হলো (Best Practice) ---
    // নিশ্চিত করুন যে আপনার .env.local ফাইলে GITHUB_CLIENT_ID এবং GITHUB_CLIENT_SECRET আছে।
    GitHub({
      clientId: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
    }),
  ],
  session: {
    // Using "jwt" as the session strategy is recommended. [3]
    strategy: "jwt",
  },
  callbacks: {
    // Callbacks can be used to control what happens when an action is performed.
    async session({ session, token }) {
      if (token.sub && session.user) {
        session.user.id = token.sub;
      }
      return session;
    },
  },
  pages: {
    // Defines custom pages for sign-in, sign-out, and error handling.
    signIn: "/sign-in",
    // error: '/auth/error', // Optional: for custom error pages
  },
  // --- ডিবাগিং-এর জন্য এই সেকশনটি যোগ করা যেতে পারে ---
  // এটি টার্মিনালে Auth.js-এর বিভিন্ন ইভেন্ট, সেশন এবং এরর লগ করবে।
  debug: process.env.NODE_ENV === "development",
});
