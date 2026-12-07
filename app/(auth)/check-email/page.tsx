'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';

export default function CheckEmailPage() {
  const router = useRouter();
  const [code, setCode] = useState('');
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  // Retrieve email from session storage, or redirect back to register
  useEffect(() => {
    const storedEmail = sessionStorage.getItem('pending_email');
    if (storedEmail) {
      setEmail(storedEmail);
    } else {
      router.push('/register');
    }
  }, [router]);

  // const handleVerify = async (e: React.FormEvent) => {
  //   e.preventDefault();
  //   if (code.length !== 6) return;

  //   setIsLoading(true);
  //   setApiError(null);

  //   try {
  //     const response = await fetch('http://localhost:8080/api/v1/auth/verify-email', {
  //       method: 'POST',
  //       headers: { 'Content-Type': 'application/json' },
  //       body: JSON.stringify({ email, code })
  //     });

  //     // Spring Boot returns 204 No Content on success
  //     if (response.status === 204) {
  //       // Clear the temporary email from storage
  //       sessionStorage.removeItem('pending_email');
  //       router.push('/email-confirmed');
  //     } else {
  //       const result = await response.json();
  //       throw new Error(result.message || 'Invalid or expired code');
  //     }
  //   } catch (err: any) {
  //     setApiError(err.message || 'Something went wrong. Please try again.');
  //   } finally {
  //     setIsLoading(false);
  //   }
  // };

    const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    if (code.length !== 6) return;
    
    setIsLoading(true);
    setApiError(null);

    try {
      // Check if mock mode is enabled
      if (process.env.NEXT_PUBLIC_USE_MOCK_API === 'true') {
        console.log('[MOCK API] Simulating email verification...');
        await new Promise(resolve => setTimeout(resolve, 800)); // Simulate delay
      } else {
        const response = await fetch('http://localhost:8080/api/v1/auth/verify-email', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, code })
        });

        if (response.status !== 204) {
          const result = await response.json();
          throw new Error(result.message || 'Invalid code');
        }
      }

      // Success! Clear email and move to the next page
      sessionStorage.removeItem('pending_email');
      router.push('/email-confirmed');
      
    } catch (err: any) {
      setApiError(err.message || 'Something went wrong');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Step Indicator */}
      <div className="flex items-center gap-2 sm:gap-3 mb-8 text-[11px] sm:text-xs font-medium">
        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="w-5 h-5 rounded bg-[#0B3B2E] text-white flex items-center justify-center text-[10px]">✓</div>
          <span className="text-gray-500 leading-tight hidden sm:block">Your<br/>details</span>
          <span className="text-gray-500 leading-tight sm:hidden">Details</span>
        </div>
        <div className="w-3 sm:w-4 h-[1px] bg-gray-200"></div>
        
        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="w-5 h-5 rounded bg-[#C8A96A] text-white flex items-center justify-center text-[10px]">2</div>
          <span className="text-[#0B3B2E] font-semibold leading-tight hidden sm:block">Verify<br/>email</span>
          <span className="text-[#0B3B2E] font-semibold leading-tight sm:hidden">Verify</span>
        </div>
        <div className="w-3 sm:w-4 h-[1px] bg-gray-200"></div>
        
        <div className="flex items-center gap-1.5 sm:gap-2">
          <div className="w-5 h-5 rounded border border-gray-200 text-gray-400 flex items-center justify-center text-[10px]">3</div>
          <span className="text-gray-400 leading-tight hidden sm:block">How you'll<br/>use it</span>
          <span className="text-gray-400 leading-tight sm:hidden">Use it</span>
        </div>
      </div>

      {/* Icon */}
      <div className="w-12 h-12 bg-gray-50 border border-gray-100 rounded-lg flex items-center justify-center mb-6">
        <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      </div>

      <h1 className="text-[28px] sm:text-[32px] font-serif text-[#0B3B2E] mb-2 leading-tight">
        Check your inbox
      </h1>
      
      <p className="text-sm text-gray-500 mb-8 leading-relaxed">
        We sent a 6-digit code to <strong className="text-gray-800">{email || 'your email'}</strong>. Enter it below to confirm your email.
      </p>

      {apiError && (
        <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-md">
          {apiError}
        </div>
      )}

      <form onSubmit={handleVerify} className="space-y-4 mb-6">
        <div>
          <input 
            type="text"
            maxLength={6}
            placeholder="000000"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
            className="w-full h-14 bg-white border border-gray-200 rounded-lg text-center text-2xl tracking-[0.5em] font-serif text-[#0B3B2E] focus:outline-none focus:ring-1 focus:ring-[#0B3B2E] focus:border-[#0B3B2E]"
          />
        </div>
        <Button 
          type="submit"
          disabled={code.length !== 6 || isLoading}
          className="w-full bg-[#0B3B2E] hover:bg-[#155e4b] disabled:opacity-50 disabled:cursor-not-allowed text-white py-3.5 rounded-lg text-sm font-medium"
        >
          {isLoading ? 'Verifying...' : 'Confirm email'}
        </Button>
      </form>

      <div className="flex flex-col gap-2">
        <Button variant="outline" className="w-full border-gray-300 text-gray-700 py-3.5 rounded-lg text-sm font-medium">
          Resend code in 0:42
        </Button>
      </div>
      
      <p className="text-xs text-gray-500 text-center mt-6">
        Wrong address? <button className="text-gray-800 font-medium underline">Change email</button>. Can't find it? Check spam or promotions.
      </p>
    </>
  );
}