'use client';

import React, { useState } from 'react';
import { useSignUp } from '@clerk/nextjs';
import { useRouter } from 'next/navigation';

export default function CustomSignUp() {
  const { isLoaded, signUp, setActive } = useSignUp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  // --- Email/Password වලින් Sign Up වීම ---
  const handleEmailPasswordSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isLoaded) return;

    setIsLoading(true);
    setError('');

    try {
      // 1. User ව create කරන්න උත්සාහ කරනවා
      const result = await signUp.create({
        emailAddress: email,
        password,
      });

      // 2. බලනවා sign up එක complete ද කියලා
      if (result.status === 'complete') {
        // 3. සාර්ථක නම්, session එක active කරලා dashboard එකට යවනවා
        await setActive({ session: result.createdSessionId });
        router.push('/dashboard');
      } else {
        // (Clerk dashboard එකේ email verification 'on' කරලා නම්, 
        // ඔයාට code එකක් enter කරන්න තවත් step එකක් මෙතන add කරන්න වෙනවා)
        console.log(result);
        setError('Sign up failed. Please try again.');
      }
    } catch (err: any) {
      console.error('Sign-up error:', err);
      setError(err.errors[0]?.longMessage || 'An unknown error occurred.');
    } finally {
      setIsLoading(false);
    }
  };

  // --- UI (JSX) ---
  // (UI එක CustomSignIn එකට ගොඩක් සමානයි, 
  // මම මෙතනට අලුතින් හදන්නේ නැහැ. 
  // ඔයාට පුළුවන් CustomSignIn එකේ JSX එක copy කරලා, 
  // "Sign In" කියන වචන "Sign Up" වලට replace කරන්න)
  return (
    <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-md">
      <h3 className="text-center text-2xl font-bold text-gray-900">
        Create Account
      </h3>
      
      {error && (
        <div className="mt-4 rounded-md border border-red-300 bg-red-50 p-3 text-center text-sm text-red-700">
          {error}
        </div>
      )}

      {/* Social Logins (Google, etc.) මෙතනත් add කරන්න පුළුවන් */}
      {/* ... */}

      <form onSubmit={handleEmailPasswordSignUp} className="mt-6">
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
              Password (අවම අකුරු 8ක්)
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
            className="w-full rounded-md bg-green-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:bg-green-300"
          >
            {isLoading ? 'Creating Account...' : 'Continue'}
          </button>
        </div>
      </form>
    </div>
  );
}