'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function ForgotPasswordPage() {
  return (
    <>
      {/* Step Indicator */}
      <div className="flex items-center gap-2 mb-10 text-xs font-medium">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded bg-[#C8A96A] text-white flex items-center justify-center">1</div>
          <span className="text-[#0B3B2E] font-semibold">Find account</span>
        </div>
        <div className="w-6 h-[1px] bg-gray-200"></div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded border border-gray-200 text-gray-400 flex items-center justify-center">2</div>
          <span className="text-gray-400">Enter code</span>
        </div>
        <div className="w-6 h-[1px] bg-gray-200"></div>
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 rounded border border-gray-200 text-gray-400 flex items-center justify-center">3</div>
          <span className="text-gray-400">New password</span>
        </div>
      </div>

      <div className="w-12 h-12 bg-gray-50 border border-gray-100 rounded-lg flex items-center justify-center mb-6">
        <svg className="w-5 h-5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
        </svg>
      </div>

      <h1 className="text-[32px] font-serif text-[#0B3B2E] mb-2">Forgot your password?</h1>
      <p className="text-sm text-gray-500 mb-8 leading-relaxed">
        Enter the phone number or email on your account. We'll send you a 6-digit code to reset it.
      </p>

      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">Phone number or email</label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:border-[#0B3B2E] focus:ring-1 focus:ring-[#0B3B2E]"
          />
        </div>

        <Button type="submit" className="w-full bg-[#0B3B2E] hover:bg-[#155e4b] text-white py-3 rounded-md text-sm font-medium mt-4">
          Send reset code
        </Button>
      </form>
      
      <p className="mt-8 text-xs text-gray-500 text-center">
        Remembered it? <Link href="/login" className="underline text-[#0B3B2E]">Back to sign in</Link>
      </p>
    </>
  );
}