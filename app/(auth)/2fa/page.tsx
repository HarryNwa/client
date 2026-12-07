'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { fetchWithAuth } from '@/lib/api';

export default function TwoFactorPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'app' | 'sms'>('app');
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const handleCodeChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newCode = [...code];
    newCode[index] = value.slice(-1);
    setCode(newCode);
    
    if (value && index < 5) {
      document.getElementById(`2fa-input-${index + 1}`)?.focus();
    }
  };

  const handleActivate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (code.some(digit => digit === '')) return;

    setIsLoading(true);
    setApiError(null);

    try {
      // If mock mode is enabled, just wait and redirect
      if (process.env.NEXT_PUBLIC_USE_MOCK_API === 'true') {
        await new Promise(resolve => setTimeout(resolve, 800));
      } else {
        // Call backend to verify the code and turn on 2FA
        await fetchWithAuth('/api/v1/auth/2fa/verify', {
          method: 'POST',
          body: JSON.stringify({ code: code.join('') })
        });
      }
      
      // Success, move to the next step
      router.push('/account-type');
    } catch (err: any) {
      setApiError(err.message || 'Invalid 2FA code. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <h1 className="text-[32px] font-serif text-[#0B3B2E] mb-2">Protect your account</h1>
      <p className="text-sm text-gray-500 mb-8 leading-relaxed">
        Two-step verification asks for a code from your phone whenever you sign in on a new device, make an offer, or move money.
      </p>

      {apiError && (
        <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-md">
          {apiError}
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-2 mb-6 bg-gray-50 p-1 rounded-lg w-fit">
        <button
          onClick={() => setActiveTab('app')}
          className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
            activeTab === 'app' ? 'bg-[#0B3B2E] text-white shadow-sm' : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          Authenticator app
        </button>
        <button
          onClick={() => setActiveTab('sms')}
          className={`px-4 py-1.5 text-sm font-medium rounded-md transition-colors ${
            activeTab === 'sms' ? 'bg-[#0B3B2E] text-white shadow-sm' : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          SMS only
        </button>
      </div>

      <form onSubmit={handleActivate}>
        {activeTab === 'app' ? (
          <div className="border border-gray-200 rounded-xl p-6 mb-8 flex flex-col sm:flex-row gap-6">
            {/* QR Code Placeholder */}
            <div className="w-[120px] h-[120px] bg-white border border-gray-200 rounded-lg flex items-center justify-center shrink-0 mx-auto sm:mx-0">
               <svg className="w-20 h-20 text-black" viewBox="0 0 24 24" fill="currentColor">
                 <path d="M3 3h6v6H3V3zm2 2v2h2V5H5zm8-2h6v6h-6V3zm2 2v2h2V5h-2zM3 15h6v6H3v-6zm2 2v2h2v-2H5zm10-4h2v2h-2v-2zm-2-2h2v2h-2v-2zm-2-2h2v2h-2v-2zm-2 2h2v2h-2v-2zm-2 2h2v2h-2v-2zm10 4h2v2h-2v-2zm2-2h2v2h-2v-2zm2-2h2v2h-2v-2zm-2-2h2v2h-2v-2zm2-2h2v2h-2v-2z"/>
               </svg>
            </div>
            
            <div className="text-sm text-gray-600 space-y-2 flex-1">
              <p><strong className="text-gray-900">1.</strong> Open Google Authenticator, Microsoft Authenticator or similar.</p>
              <p><strong className="text-gray-900">2.</strong> Scan this code.</p>
              <p><strong className="text-gray-900">3.</strong> Enter the 6-digit code it shows.</p>
              <p className="text-xs text-gray-400 mt-4">Can't scan? Key: JBSW Y3DP EHPK 3PXP</p>
            </div>
          </div>
        ) : (
          <div className="border border-gray-200 rounded-xl p-6 mb-8 text-sm text-gray-600">
            We will send an SMS with a 6-digit code to your registered phone number whenever you sign in.
          </div>
        )}

        {/* 6-Digit Input */}
        <div className="flex gap-2 mb-8">
          {code.map((digit, i) => (
            <input
              key={i}
              id={`2fa-input-${i}`}
              type="text"
              inputMode="numeric"
              value={digit}
              onChange={(e) => handleCodeChange(i, e.target.value)}
              className="w-full h-[52px] border border-gray-200 rounded-lg text-center text-xl font-serif focus:outline-none focus:ring-1 focus:ring-[#0B3B2E] focus:border-[#0B3B2E]"
            />
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <Button 
            type="submit" 
            disabled={code.some(digit => digit === '') || isLoading}
            className="flex-1 bg-[#0B3B2E] hover:bg-[#155e4b] disabled:opacity-50 text-white py-3 rounded-md text-sm font-medium"
          >
            {isLoading ? 'Activating...' : 'Turn on two-step'}
          </Button>
          
          {/* The Skip Button */}
          <Link href="/account-type" className="flex-1">
            <Button type="button" variant="ghost" className="w-full text-gray-600 hover:text-gray-900 py-3 rounded-md text-sm font-medium">
              Skip for now
            </Button>
          </Link>
        </div>
      </form>
    </>
  );
}