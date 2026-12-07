'use client';

import { useState } from 'react';

export default function NotificationsPage() {
  const [activeTab, setActiveTab] = useState('All');
  const tabs = ['All', 'Deals - 2', 'Money', 'Offers', 'Verification', 'Security'];

  return (
    <div className="p-8 max-w-[900px] mx-auto">
      
      <div className="flex justify-between items-start mb-6">
        <div>
          <h1 className="text-3xl font-serif text-[#0B3B2E] mb-1">Notifications</h1>
          <p className="text-sm text-gray-500">3 unread</p>
        </div>
        <div className="flex gap-3">
          <button className="text-sm font-medium text-[#0B3B2E] flex items-center gap-1 hover:underline">✓ Mark all as read</button>
          <button className="px-4 py-1.5 border border-gray-300 rounded-md text-sm font-medium bg-white hover:bg-gray-50 flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
            Settings
          </button>
        </div>
      </div>

      <div className="flex gap-2 mb-8 overflow-x-auto pb-2 hide-scrollbar">
        {tabs.map((tab) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${activeTab === tab ? 'bg-[#0B3B2E] text-white' : 'bg-transparent text-gray-600 hover:bg-gray-100 border border-transparent'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mb-8">
        <p className="text-[10px] font-bold text-gray-400 mb-3 uppercase tracking-wider">Today</p>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm divide-y divide-gray-100">
          
          {/* Item 1 */}
          <div className="p-5 flex gap-4 hover:bg-gray-50 transition-colors cursor-pointer">
             <div className="mt-0.5 relative shrink-0">
               <div className="w-8 h-8 rounded-full bg-[#F4F8F6] flex items-center justify-center text-[#0B3B2E] border border-[#E6F0EB]">
                 <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
               </div>
               <span className="absolute top-0 right-0 w-2 h-2 bg-[#E86F38] border border-white rounded-full"></span>
             </div>
             <div className="flex-1">
               <p className="text-sm font-medium text-gray-900 mb-0.5">7 days left of due diligence on DL-4471</p>
               <p className="text-xs text-gray-500 mb-2">Abijo GRA plot · due diligence ends Tue 3 Nov. Check what your lawyer still needs.</p>
               <p className="text-[10px] text-gray-400">09:00</p>
             </div>
             <button className="text-xs font-semibold text-[#0B3B2E] self-start hover:underline shrink-0">Checklist →</button>
          </div>

          {/* Item 2 */}
          <div className="p-5 flex gap-4 hover:bg-gray-50 transition-colors cursor-pointer">
             <div className="mt-0.5 relative shrink-0">
               <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 border border-gray-100">
                 <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
               </div>
               <span className="absolute top-0 right-0 w-2 h-2 bg-[#E86F38] border border-white rounded-full"></span>
             </div>
             <div className="flex-1">
               <p className="text-sm font-medium text-gray-900 mb-0.5">Okafor Land Holdings uploaded the survey plan</p>
               <p className="text-xs text-gray-500 mb-2">Abijo GRA plot · ready for your lawyer to review</p>
               <p className="text-[10px] text-gray-400">08:41</p>
             </div>
             <button className="text-xs font-semibold text-[#0B3B2E] self-start hover:underline shrink-0">View →</button>
          </div>

          {/* Item 3 */}
          <div className="p-5 flex gap-4 hover:bg-gray-50 transition-colors cursor-pointer">
             <div className="mt-0.5 relative shrink-0">
               <div className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-600 border border-gray-100">
                 <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
               </div>
               <span className="absolute top-0 right-0 w-2 h-2 bg-[#E86F38] border border-white rounded-full"></span>
             </div>
             <div className="flex-1">
               <p className="text-sm font-medium text-gray-900 mb-0.5">A transfer of ₦1,500,000 is on hold</p>
               <p className="text-xs text-gray-500 mb-2">It came from an account in a different name. Tell us about it by Thu 29 Oct.</p>
               <p className="text-[10px] text-gray-400">Yesterday, 16:21</p>
             </div>
             <button className="text-xs font-semibold text-[#0B3B2E] self-start hover:underline shrink-0">Review →</button>
          </div>

        </div>
      </div>

      <div>
        <p className="text-[10px] font-bold text-gray-400 mb-3 uppercase tracking-wider">Earlier</p>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm divide-y divide-gray-100">
           
           {[
             { icon: 'key', title: 'New sign-in on Chrome, Windows', desc: 'Lagos · 24 Oct, 21:12. If this wasn\'t you, secure your account now.', time: '24 Oct' },
             { icon: 'check', title: 'Seller countered your offer at ₦35,000,000', desc: 'Awoyaya plot · you have 48 hours to accept or decline', time: '20 Oct' },
             { icon: 'check', title: 'Okafor Land Holdings accepted your offer', desc: '₦47,000,000 for the Abijo GRA plot. Your deal room is open.', time: '20 Oct' },
             { icon: 'lock', title: '₦2,350,000 moved to escrow', desc: 'Commitment deposit for the Abijo GRA plot. Held safely until the deal completes or ends.', time: '19 Oct' },
             { icon: 'wallet', title: '₦8,000,000 added to your wallet', desc: 'Bank transfer from TOLUWANI ADEBAYO · GTBank', time: '17 Oct' },
             { icon: 'shield', title: 'You\'re verified at Tier 2', desc: 'You can now make offers up to ₦50,000,000.', time: '1 Oct' },
           ].map((item, i) => (
            <div key={i} className="p-5 flex gap-4 hover:bg-gray-50 transition-colors cursor-pointer">
              <div className="mt-0.5 shrink-0">
                <div className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-400">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                </div>
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900 mb-0.5">{item.title}</p>
                <p className="text-xs text-gray-500 mb-2">{item.desc}</p>
                <p className="text-[10px] text-gray-400">{item.time}</p>
              </div>
            </div>
           ))}
        </div>
        <p className="text-center text-xs text-gray-500 mt-6">Notifications older than 90 days are in Documents and records.</p>
      </div>

    </div>
  );
}