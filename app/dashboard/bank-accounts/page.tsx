'use client';

import { useState } from 'react';

export default function BankAccountsPage() {
  const [isAdding, setIsAdding] = useState(true);

  return (
    <div className="p-8 max-w-[800px] mx-auto">
      
      <div className="mb-8">
        <h1 className="text-3xl font-serif text-[#0B3B2E] mb-2">Bank accounts</h1>
        <p className="text-sm text-gray-500">Where withdrawals and refunds are paid. The name must match your verified ID.</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-8 divide-y divide-gray-100">
        
        <div className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
             <div className="w-10 h-10 rounded bg-gray-50 flex items-center justify-center text-gray-400">
               <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
             </div>
             <div>
               <p className="text-sm font-semibold text-gray-900 flex items-center gap-2">
                 GTBank •••• 2290 
                 <span className="text-[10px] bg-[#F4F8F6] text-[#0B3B2E] px-1.5 py-0.5 rounded">Main</span>
               </p>
               <p className="text-xs text-gray-500">TOLUWANI ADEBAYO · added 1 Oct 2026</p>
             </div>
          </div>
          <span className="flex items-center gap-1 text-xs font-semibold text-gray-600 bg-gray-50 px-2 py-1 rounded">✓ Verified</span>
        </div>

        <div className="p-4 flex items-center justify-between bg-red-50/30">
          <div className="flex items-center gap-4">
             <div className="w-10 h-10 rounded bg-white border border-red-100 flex items-center justify-center text-red-300">
               <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
             </div>
             <div>
               <p className="text-sm font-semibold text-gray-900">Access Bank •••• 0187</p>
               <p className="text-xs text-red-600 mt-0.5">Not added: the name on this account is T. A. VENTURES, which doesn't match your verified name.</p>
             </div>
          </div>
          <span className="flex items-center gap-1 text-xs font-semibold text-red-600 bg-red-100 px-2 py-1 rounded">✕ Rejected</span>
        </div>

      </div>

      {isAdding && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h3 className="text-lg font-serif text-gray-900 mb-2">Add a bank account</h3>
          <p className="text-sm text-gray-500 mb-6">You can keep up to 3 accounts. Adding one needs a two-step code.</p>

          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Bank</label>
                <select className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:border-[#0B3B2E] bg-white">
                  <option>Zenith Bank</option>
                  <option>GTBank</option>
                  <option>Access Bank</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Account number</label>
                <input type="text" defaultValue="2104417760" className="w-full border border-gray-300 rounded-md px-3 py-2.5 text-sm focus:outline-none focus:border-[#0B3B2E]" />
              </div>
            </div>

            <div className="bg-[#F4F8F6] border border-[#E6F0EB] rounded-lg p-4 flex items-center gap-3">
              <span className="text-[#0B3B2E] font-bold">✓</span>
              <div>
                <p className="text-sm font-semibold text-[#0B3B2E]">TOLUWANI ADEBAYO</p>
                <p className="text-xs text-gray-600">Name from the bank matches your verified ID</p>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-2">
              <button type="submit" className="bg-[#0B3B2E] hover:bg-[#155e4b] text-white px-6 py-2.5 rounded-md text-sm font-medium">
                Continue · enter code
              </button>
              <button type="button" onClick={() => setIsAdding(false)} className="text-gray-600 font-medium text-sm hover:text-gray-900">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

    </div>
  );
}