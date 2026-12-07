'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export default function EmailConfirmedPage() {
  return (
    <>
      {/* Icon */}
      <div className="w-12 h-12 bg-gray-50 border border-gray-100 rounded-lg flex items-center justify-center mb-6">
        <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      </div>

      <h1 className="text-[28px] sm:text-[32px] font-serif text-[#0B3B2E] mb-2">Email confirmed</h1>
      <p className="text-sm text-gray-500 mb-8 leading-relaxed">
        <strong className="text-gray-800">Your email</strong> is now confirmed. You're still signed in on this device, so you can carry straight on.
      </p>

      <div className="border border-gray-200 rounded-xl overflow-hidden mb-8">
        <div className="bg-gray-50 px-5 py-3 border-b border-gray-200 flex justify-between items-center">
          <span className="text-sm font-semibold text-gray-800">Your sign-up</span>
          <span className="text-xs text-gray-500">3 of 5 done</span>
        </div>
        
        <div className="divide-y divide-gray-100">
          {/* Step 1 */}
          <div className="p-4 flex items-center justify-between bg-white">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-[#E6F0EB] text-[#0B3B2E] flex items-center justify-center text-xs">✓</div>
              <div>
                <p className="text-sm font-medium text-gray-800">Details</p>
                <p className="text-xs text-gray-500">Phone, email and password</p>
              </div>
            </div>
            <span className="text-xs font-semibold text-[#0B3B2E]">Done</span>
          </div>
          
          {/* Step 2 */}
          <div className="p-4 flex items-center justify-between bg-white">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-[#E6F0EB] text-[#0B3B2E] flex items-center justify-center text-xs">✓</div>
              <div>
                <p className="text-sm font-medium text-gray-800">Phone number</p>
                <p className="text-xs text-gray-500">+234 803 *** 7765</p>
              </div>
            </div>
            <span className="text-xs font-semibold text-[#0B3B2E]">Verified</span>
          </div>

          {/* Step 3 */}
          <div className="p-4 flex items-center justify-between bg-white">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-[#E6F0EB] text-[#0B3B2E] flex items-center justify-center text-xs">✓</div>
              <div>
                <p className="text-sm font-medium text-gray-800">Email</p>
                <p className="text-xs text-gray-500">Confirmed just now</p>
              </div>
            </div>
            <span className="text-xs font-semibold text-[#0B3B2E]">Confirmed</span>
          </div>

          {/* Step 4 - Active */}
          <div className="p-4 flex items-center justify-between bg-[#F4F8F6] border-l-4 border-l-[#0B3B2E]">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full bg-[#0B3B2E] text-white flex items-center justify-center text-xs">4</div>
              <div>
                <p className="text-sm font-medium text-gray-900">Account type</p>
                <p className="text-xs text-gray-600">Buy, sell or both, as yourself or a business</p>
              </div>
            </div>
            <span className="text-xs font-semibold text-[#0B3B2E]">Next</span>
          </div>

          {/* Step 5 */}
          <div className="p-4 flex items-center justify-between bg-white">
            <div className="flex items-center gap-3">
              <div className="w-6 h-6 rounded-full border border-gray-300 text-gray-400 flex items-center justify-center text-xs">5</div>
              <div>
                <p className="text-sm font-medium text-gray-800">Security</p>
                <p className="text-xs text-gray-500">Two-step sign-in for payments and withdrawals</p>
              </div>
            </div>
            <span className="text-xs font-semibold text-gray-400">To do</span>
          </div>
        </div>
      </div>

      <Link href="/2fa">
        <Button className="w-full bg-[#0B3B2E] hover:bg-[#155e4b] text-white py-3.5 rounded-lg text-sm font-medium mb-4">
          Continue to account type
        </Button>
      </Link>
      <p className="text-xs text-gray-500 text-center">
        Not you? <Link href="/login" className="underline text-gray-800 font-medium">Sign out</Link>
      </p>
    </>
  );
}