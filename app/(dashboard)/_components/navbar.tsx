// ফাইলের অবস্থান: app/(dashboard)/_components/navbar.tsx

import Link from "next/link";
import { UserButton } from "./user-button"; // এই UserButton কম্পোনেন্টটিও আমরা তৈরি করবো

export const Navbar = () => {
  return (
    <nav className="bg-white border-b shadow-sm sticky top-0 z-50">
      <div className="flex items-center justify-between max-w-7xl mx-auto px-4 lg:px-8 h-16">
        {/* বাম অংশ: অ্যাপের নাম/লোগো */}
        <div className="flex items-center">
          <Link href="/dashboard" className="text-2xl font-bold text-primary">
            Momentum
          </Link>
        </div>

        {/* ডান অংশ: অন্যান্য লিঙ্ক এবং ইউজার বাটন */}
        <div className="flex items-center gap-x-4">
          {/* ভবিষ্যতে এখানে 'My Habits', 'Friends' ইত্যাদি লিঙ্ক যুক্ত করতে পারেন */}
          <UserButton />
        </div>
      </div>
    </nav>
  );
};