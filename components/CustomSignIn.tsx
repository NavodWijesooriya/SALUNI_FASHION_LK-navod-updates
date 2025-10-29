'use client'; // App Router එකේ hooks පාවිච්චි කරන්න අනිවාර්යයි!

import React, { useState } from 'react';
import { useSignIn } from '@clerk/nextjs';
import { useRouter } from 'next/navigation'; // App Router එකේ router hook එක
import Link from 'next/link';

export default function CustomSignIn() {
  const { isLoaded, signIn, setActive } = useSignIn();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  // --- 4. Simple Sign Up navigation ---
  const handleSignUp = () => {
    // Navigate to a sign-up page — create this route if it doesn't exist yet
    router.push('/sign-up');
  };

  // --- 1. Email/Password වලින් Sign In වීම ---
  const handleEmailPasswordSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoaded) return;

    setIsLoading(true);
    setError('');

    try {
      const result = await signIn.create({
        identifier: email,
        password,
      });

      if (result.status === 'complete') {
        // Sign in සාර්ථකයි, session එක active කරලා dashboard එකට යවනවා
        await setActive({ session: result.createdSessionId });
        router.push('/dashboard');
      } else {
        // (2FA වගේ දෙයක් on කරලා නම් මේක වෙන්න පුළුවන්)
        console.log(result);
        setError('Sign in failed. Please try again.');
      }
    } catch (err: any) {
      // Error එකක් ආවොත් (උදා: password වැරදියි)
      console.error('Sign-in error:', err);
      setError(err.errors[0]?.longMessage || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  // --- 2. Google වලින් Sign In වීම ---
  const handleGoogleSignIn = async () => {
    if (!isLoaded) return;
    setError('');

    try {
      await signIn.authenticateWithRedirect({
        strategy: 'oauth_google',
        redirectUrl: '/sso-callback', // Google වලින් ආපහු එන තැන
        redirectUrlComplete: '/product/cart', // Sign in වුනාට පස්සේ යන තැන
      });
    } catch (err: any) {
      console.error('Google Sign-in error:', err);
      setError(err.errors[0]?.longMessage || 'Google sign-in failed.');
    }
  };

  // --- 3. UI එක (Tailwind CSS) ---
  return (
    <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
      <h3 className="text-center text-2xl font-bold text-gray-900">
        Sign In to Saluri Fashion {/* ඔයාගේ නම දැම්මා */}
      </h3>

      {error && (
        <div className="mt-4 rounded-md border border-red-300 bg-red-50 p-3 text-center text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Google Sign In Button */}
      <button
        onClick={handleGoogleSignIn}
        disabled={isLoading}
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-md border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 disabled:opacity-50"
      >
        {/* Google Icon SVG එකක් මෙතනට දාන්න පුළුවන් */}
        Continue with Google
      </button>

      {/* Create account button (sign up) */}
      <Link href="/sign-up">
      <button
        onClick={handleSignUp}
        className="mt-3 w-full rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
        aria-label="Create an account"
      >
        Create an account
      </button>
      </Link>

      <div className="my-6 flex items-center">
        <div className="flex-grow border-t border-gray-300"></div>
        <span className="mx-4 flex-shrink text-sm text-gray-500">OR</span>
        <div className="flex-grow border-t border-gray-300"></div>
      </div>

      {/* Email/Password Form */}
      <form onSubmit={handleEmailPasswordSignIn}>
        <div className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700"
            >
              Email address
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
              required
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
              required
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-blue-300"
          >
            {isLoading ? 'Signing In...' : 'Continue'}
          </button>
        </div>
      </form>
    </div>
  );
}