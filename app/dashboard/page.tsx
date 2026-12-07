'use client';

import Link from 'next/link';

export default function OverviewPage() {
  return (
    <div className="p-6 lg:p-8 max-w-6xl mx-auto space-y-6">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-serif text-[#0B3B2E]">Welcome back, John</h1>
          <p className="text-sm text-gray-500 mt-1">Here is what's happening with your land deals.</p>
        </div>
        <Link href="/dashboard/search" className="bg-[#0B3B2E] text-white px-5 py-2.5 rounded-md text-sm font-medium hover:bg-[#155e4b]">
          Find land
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-xs text-gray-500 font-medium mb-1">Wallet balance</p>
          <p className="text-2xl font-serif text-gray-900">₦6,325,000</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-xs text-gray-500 font-medium mb-1">In escrow</p>
          <p className="text-2xl font-serif text-gray-900">₦2,350,000</p>
        </div>
        <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm">
          <p className="text-xs text-gray-500 font-medium mb-1">Active deals</p>
          <p className="text-2xl font-serif text-gray-900">2</p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="p-5 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-lg font-serif text-gray-900">Your active deals</h2>
          <Link href="/dashboard/deals" className="text-sm font-medium text-[#0B3B2E] hover:underline">See all</Link>
        </div>
        <div className="divide-y divide-gray-100">
           <div className="p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 hover:bg-gray-50 cursor-pointer">
             <div className="flex items-center gap-4">
               <div className="w-16 h-12 bg-gray-200 rounded-lg overflow-hidden shrink-0"></div>
               <div>
                 <p className="text-sm font-semibold text-gray-900">600 sqm plot, Abijo GRA</p>
                 <p className="text-xs text-gray-500 mt-1">Deal DL-4471 · Due diligence, day 7 of 14</p>
               </div>
             </div>
             <div className="flex items-center gap-3 w-full md:w-auto">
                <div className="flex-1 md:flex-none">
                  <div className="w-full md:w-32 bg-gray-200 rounded-full h-1.5">
                    <div className="bg-[#C8A96A] h-1.5 rounded-full w-1/2"></div>
                  </div>
                </div>
                <span className="text-xs font-semibold bg-[#F4F8F6] text-[#0B3B2E] px-2 py-1 rounded">In progress</span>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
}