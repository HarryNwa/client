'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setApiError(null);

    try {
      const response = await fetch('http://localhost:8080/api/v1/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || 'Invalid email or password');
      }

      // Save the token and user role
      localStorage.setItem('access_token', result.accessToken);
      localStorage.setItem('user_role', result.role);
      
      // Redirect to the dashboard
      router.push('/dashboard');
    } catch (err: any) {
      setApiError(err.message || 'Something went wrong. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <h1 className="text-[32px] font-serif text-[#0B3B2E] mb-2">Welcome back</h1>
      <p className="text-sm text-gray-500 mb-8">
        New here? <Link href="/register" className="underline text-[#0B3B2E] font-medium">Create an account</Link>
      </p>

      {apiError && (
        <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-md">
          {apiError}
        </div>
      )}

      <form className="space-y-5" onSubmit={handleLogin}>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone number or email</label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:border-[#0B3B2E] focus:ring-1 focus:ring-[#0B3B2E]"
            required
          />
        </div>

        <div>
          <div className="flex justify-between items-center mb-1.5">
            <label className="block text-sm font-medium text-gray-700">Password</label>
            <Link href="/forgot-password" className="text-xs font-medium text-[#0B3B2E] hover:underline">Forgot password?</Link>
          </div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:border-[#0B3B2E] focus:ring-1 focus:ring-[#0B3B2E]"
            required
          />
        </div>

        <div className="flex items-center gap-3 pt-2">
          <input type="checkbox" className="w-4 h-4 rounded border-gray-300 text-[#0B3B2E] focus:ring-[#0B3B2E]" />
          <label className="text-sm text-gray-600">Keep me signed in on this device</label>
        </div>

        <Button 
          type="submit" 
          disabled={isLoading}
          className="w-full bg-[#0B3B2E] hover:bg-[#155e4b] disabled:opacity-50 text-white py-3 rounded-md text-sm font-medium mt-4"
        >
          {isLoading ? 'Signing in...' : 'Sign in'}
        </Button>
      </form>
      
      <p className="mt-8 text-xs text-gray-500 text-center">
        Trouble signing in? <Link href="#" className="underline text-[#0B3B2E]">Get help</Link>
      </p>
    </>
  );
}