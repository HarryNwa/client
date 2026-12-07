'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { fetchWithAuth } from '@/lib/api';

export default function AccountTypePage() {
  const router = useRouter();
  const [usage, setUsage] = useState<'buy' | 'sell' | 'both'>('buy');
  const [type, setType] = useState<'individual' | 'business'>('individual');
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setApiError(null);

    try {
      // Map the usage to your backend's Role enum (BUYER, SELLER, etc.)
      const role = usage === 'buy' ? 'BUYER' : usage === 'sell' ? 'SELLER' : 'BOTH';
      
      await fetchWithAuth('/api/v1/users/me', {
        method: 'PATCH',
        body: JSON.stringify({
          role,
          accountType: type.toUpperCase()
        })
      });

      // Redirect to the main dashboard after successful save
      router.push('/dashboard');
    } catch (err: any) {
      setApiError(err.message || 'Failed to save your preference.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <h1 className="text-[32px] font-serif text-[#0B3B2E] mb-2">How will you use Tranxactrust?</h1>
      <p className="text-sm text-gray-500 mb-8">You can change this later from your profile.</p>

      {apiError && (
        <div className="mb-6 p-3 bg-red-50 border border-red-200 text-red-600 text-sm rounded-md">
          {apiError}
        </div>
      )}

      <form className="space-y-8" onSubmit={handleSubmit}>
        
        {/* I want to Section */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-3">I want to</label>
          <div className="space-y-3">
            {[
              { id: 'buy', title: 'Buy land', desc: 'Search verified listings and make offers with your deposit held in escrow.', need: 'Needs: ID check before your first deposit' },
              { id: 'sell', title: 'Sell land', desc: 'List plots you own or are authorised to sell.', need: 'Needs: ID, proof of address and ownership documents before listing' },
              { id: 'both', title: 'Both', desc: 'Switch between buying and selling from the top bar.', need: 'Needs: everything sellers need' },
            ].map((option) => (
              <div 
                key={option.id}
                onClick={() => setUsage(option.id as any)}
                className={`relative flex cursor-pointer rounded-lg border p-4 transition-all ${
                  usage === option.id ? 'border-[#0B3B2E] bg-[#F4F8F6]' : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <div className="flex items-center h-5">
                  <input
                    type="radio"
                    name="usage"
                    checked={usage === option.id}
                    onChange={() => setUsage(option.id as any)}
                    className="h-4 w-4 border-gray-300 text-[#0B3B2E] focus:ring-[#0B3B2E]"
                  />
                </div>
                <div className="ml-3 flex flex-col">
                  <span className={`block text-sm font-medium ${usage === option.id ? 'text-[#0B3B2E]' : 'text-gray-900'}`}>{option.title}</span>
                  <span className="block text-xs text-gray-500 mt-1">{option.desc}</span>
                  <span className="block text-xs font-semibold text-[#0B3B2E] mt-2">{option.need}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Account type Section */}
        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-3">Account type</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
             {[
              { id: 'individual', title: 'Individual', desc: 'Just you, in your own name.', need: 'Your NIN and BVN' },
              { id: 'business', title: 'Business', desc: 'A company registered with CAC.', need: 'RC number and its directors' },
            ].map((option) => (
              <div 
                key={option.id}
                onClick={() => setType(option.id as any)}
                className={`relative flex cursor-pointer rounded-lg border p-4 transition-all ${
                  type === option.id ? 'border-[#0B3B2E] bg-[#F4F8F6]' : 'border-gray-200 hover:border-gray-300 bg-white'
                }`}
              >
                <div className="flex items-center h-5">
                  <input
                    type="radio"
                    name="type"
                    checked={type === option.id}
                    onChange={() => setType(option.id as any)}
                    className="h-4 w-4 border-gray-300 text-[#0B3B2E] focus:ring-[#0B3B2E]"
                  />
                </div>
                <div className="ml-3 flex flex-col">
                  <span className={`block text-sm font-medium ${type === option.id ? 'text-[#0B3B2E]' : 'text-gray-900'}`}>{option.title}</span>
                  <span className="block text-xs text-gray-500 mt-1">{option.desc}</span>
                  <span className="block text-xs font-semibold text-[#0B3B2E] mt-2">{option.need}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <Button type="submit" disabled={isLoading} className="w-full bg-[#0B3B2E] hover:bg-[#155e4b] text-white py-3 rounded-md text-sm font-medium mt-4">
          {isLoading ? 'Saving...' : 'Continue'}
        </Button>
      </form>
      
      <p className="mt-6 text-xs text-gray-500 leading-relaxed text-center">
        Estate agents acting for a seller choose Sell land, then add a signed mandate later. <a href="#" className="underline">Start an agent mandate</a>
      </p>
    </>
  );
}