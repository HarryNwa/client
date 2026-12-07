'use client';

import { useState } from 'react';

export default function DocumentsPage() {
  const [activeTab, setActiveTab] = useState('All - 11');
  const tabs = ['All - 11', 'Deals', 'Receipts', 'Statements', 'Verification'];

  return (
    <div className="p-8 max-w-[1000px] mx-auto">
      
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-serif text-[#0B3B2E] mb-2">Documents and records</h1>
          <p className="text-sm text-gray-500">Everything we've issued you. You can always download these, even if your account is restricted.</p>
        </div>
        <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium bg-white hover:bg-gray-50 flex items-center gap-2 shrink-0">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
          Download all (ZIP)
        </button>
      </div>

      <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
        {tabs.map((tab) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-3 py-1.5 rounded-md text-sm font-medium whitespace-nowrap transition-colors ${activeTab === tab ? 'bg-[#0B3B2E] text-white' : 'bg-transparent text-gray-600 hover:bg-gray-100 border border-transparent'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mb-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Abijo GRA Plot · DL-4471</div>
      
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm divide-y divide-gray-100 mb-8">
         {[
           { icon: '📄', title: 'Offer and deposit terms (signed)', desc: 'v1.0 · signed 19 Oct 2026 with two-step code', type: 'PDF' },
           { icon: '🔒', title: 'Escrow deposit certificate', desc: '₦2,350,000 held in ESC-4471 · 19 Oct', type: 'PDF' },
           { icon: '📄', title: 'Title search result EV-55821', desc: 'Lagos State Lands Bureau · 22 Oct', type: 'PDF' },
         ].map((doc, i) => (
            <div key={i} className="p-4 flex items-center justify-between hover:bg-gray-50">
               <div className="flex items-center gap-4">
                 <div className="w-8 h-8 bg-gray-50 border border-gray-100 rounded flex items-center justify-center text-gray-400">{doc.icon}</div>
                 <div>
                   <p className="text-sm font-medium text-gray-900">{doc.title}</p>
                   <p className="text-xs text-gray-500">{doc.desc}</p>
                 </div>
               </div>
               <div className="flex items-center gap-3">
                 <span className="text-[10px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded font-medium">• {doc.type}</span>
                 <button className="text-sm text-gray-500 hover:text-[#0B3B2E] flex items-center gap-1">↓ Download</button>
               </div>
            </div>
         ))}
      </div>

      <div className="mb-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Receipts</div>
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm divide-y divide-gray-100 mb-8">
         {[
           { title: 'Withdrawal WD-21087', desc: '₦2,000,000 to GTBank ·••• 2290 · 27 Oct' },
           { title: 'Bank transfer in TXN-7D9902', desc: '₦8,000,000 · 17 Oct' },
           { title: 'Card top-up TXN-6A3F38', desc: '₦500,000 · 9 Oct' },
         ].map((doc, i) => (
            <div key={i} className="p-4 flex items-center justify-between hover:bg-gray-50">
               <div className="flex items-center gap-4">
                 <div className="w-8 h-8 bg-gray-50 border border-gray-100 rounded flex items-center justify-center text-gray-400">🧾</div>
                 <div>
                   <p className="text-sm font-medium text-gray-900">{doc.title}</p>
                   <p className="text-xs text-gray-500">{doc.desc}</p>
                 </div>
               </div>
               <div className="flex items-center gap-3">
                 <span className="text-[10px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded font-medium">• PDF</span>
                 <button className="text-sm text-gray-500 hover:text-[#0B3B2E] flex items-center gap-1">↓ Download</button>
               </div>
            </div>
         ))}
      </div>

      <div className="mb-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Statements and tax</div>
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm divide-y divide-gray-100">
         {[
           { title: 'Wallet statement - October 2026', desc: 'Available from 1 Nov · this month so far' },
           { title: 'Wallet statement - September 2026', desc: 'No transactions' },
         ].map((doc, i) => (
            <div key={i} className="p-4 flex items-center justify-between hover:bg-gray-50">
               <div className="flex items-center gap-4">
                 <div className="w-8 h-8 bg-gray-50 border border-gray-100 rounded flex items-center justify-center text-gray-400">📊</div>
                 <div>
                   <p className="text-sm font-medium text-gray-900">{doc.title}</p>
                   <p className="text-xs text-gray-500">{doc.desc}</p>
                 </div>
               </div>
               <div className="flex items-center gap-3">
                 <span className="text-[10px] bg-gray-100 text-gray-600 px-1.5 py-0.5 rounded font-medium">• PDF · CSV</span>
                 <button className="text-sm text-gray-500 hover:text-[#0B3B2E] flex items-center gap-1">↓ Download</button>
               </div>
            </div>
         ))}
      </div>

    </div>
  );
}