'use client';

import { useState, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';

export default function VerifyPage() {
  const router = useRouter();
  const [code, setCode] = useState<string[]>(['', '', '', '', '', '']);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Handle typing a number
  const handleChange = (index: number, value: string) => {
    // Only allow digits
    if (!/^\d*$/.test(value)) return;

    const newCode = [...code];
    // If they typed multiple characters (e.g., autocomplete), take the last one
    newCode[index] = value.slice(-1); 
    setCode(newCode);

    // Auto-focus next input if a number was entered
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  // Handle Backspace
  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      if (!code[index] && index > 0) {
        // If current box is empty, delete the previous box and focus it
        const newCode = [...code];
        newCode[index - 1] = '';
        setCode(newCode);
        inputRefs.current[index - 1]?.focus();
      } else {
        // Clear current box
        const newCode = [...code];
        newCode[index] = '';
        setCode(newCode);
      }
    }
  };

  // Handle Paste
  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
    if (!pastedData) return;

    const newCode = [...code];
    for (let i = 0; i < pastedData.length; i++) {
      newCode[i] = pastedData[i];
    }
    setCode(newCode);

    // Focus the last filled box
    const focusIndex = Math.min(pastedData.length, 5);
    inputRefs.current[focusIndex]?.focus();
  };

  const isComplete = code.every((digit) => digit !== '');

  const handleSubmit = () => {
    if (!isComplete) return;
    // Here you would make the API call to verify the OTP
    console.log('Verifying code:', code.join(''));
    
    // Navigate to the email verification page
    router.push('/check-email'); 
  };

  return (
    <div className="w-full max-w-[500px] bg-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 p-8 sm:p-10">
      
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
          <span className="text-[#0B3B2E] font-semibold leading-tight hidden sm:block">Verify phone<br/>& email</span>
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
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
        </svg>
      </div>

      <h1 className="text-[28px] sm:text-[32px] font-serif text-[#0B3B2E] mb-2 leading-tight">
        Enter the code we texted you
      </h1>
      
      <p className="text-sm text-gray-500 mb-8">
        Sent to <span className="text-gray-800">+234 708 070 2920</span>. <button className="underline text-gray-800 font-medium">Change number</button>
      </p>

      {/* OTP Input Boxes */}
      <div className="flex gap-2 sm:gap-3 mb-8">
        {code.map((digit, i) => (
          <input
            key={i}
            ref={(el) => { inputRefs.current[i] = el; }}
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            value={digit}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            onPaste={handlePaste}
            className={`w-full h-[56px] sm:h-[60px] border rounded-lg text-center text-2xl font-serif focus:outline-none focus:ring-1 focus:ring-[#0B3B2E] focus:border-[#0B3B2E] transition-colors ${
              digit ? 'border-[#0B3B2E] bg-white text-[#0B3B2E]' : 'border-gray-200 bg-white text-gray-800'
            }`}
          />
        ))}
      </div>

      {/* Resend timer */}
      <div className="text-center text-sm text-gray-500 mb-8">
        Didn't get it? Resend in <strong className="text-[#0B3B2E]">0:42</strong>
      </div>

      {/* Submit Button */}
      <Button 
        onClick={handleSubmit}
        disabled={!isComplete}
        className="w-full bg-[#0B3B2E] hover:bg-[#155e4b] disabled:opacity-50 disabled:cursor-not-allowed text-white py-3.5 rounded-lg text-sm font-medium mb-6"
      >
        Verify and continue
      </Button>

      {/* Confirmation Info Box */}
      <div className="bg-white border border-gray-200 rounded-lg p-4 flex gap-3 items-start">
        <svg className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <p className="text-xs text-gray-600 leading-relaxed">
          We've also sent a confirmation link to <br/><strong className="text-gray-800">john.adeniyi@mail.com</strong>.
        </p>
      </div>

    </div>
  );
}