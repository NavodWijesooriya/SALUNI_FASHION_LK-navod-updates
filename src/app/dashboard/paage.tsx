'use client'; // Sign out function එකට client component ඕනේ

import { useClerk, useUser } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';

export default function DashboardPage() {
  const { user } = useUser(); // Sign in වෙලා ඉන්න user ගේ data ගන්න
  const { signOut } = useClerk(); // Sign out function එක ගන්න
  const router = useRouter();

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold">
        Welcome to your Dashboard!
      </h1>
      
      {/* user ගේ data පෙන්වනවා */}
      {user && (
        <p className="mt-4 text-lg">
          Hello, {user.firstName || user.emailAddresses[0].emailAddress}
        </p>
      )}

      {/* Custom Sign Out Button */}
      <button
        onClick={() => signOut(() => router.push('/sign-in'))}
        className="mt-6 rounded-md bg-red-600 px-4 py-2 font-medium text-white hover:bg-red-700"
      >
        Sign Out
      </button>

      {/* **පහසු ක්‍රමය:**
        Clerk ගේ UserButton එක පාවිච්චි කරනවා නම්, branding නැහැ.
        ඒකෙන් profile manage කරන්නත්, sign out වෙන්නත් පුළුවන්.
        import { UserButton } from '@clerk/nextjs';
        <div className="absolute top-4 right-4">
          <UserButton afterSignOutUrl="/sign-in" />
        </div>
      */}
    </div>
  );
}