'use client'; // මේකත් client component එකක්

import { AuthenticateWithRedirectCallback } from '@clerk/nextjs';

export default function SsoCallback() {
  // Google වලින් redirect වුනාම session එක handle කරගන්න
  return <AuthenticateWithRedirectCallback />;
}