'use client';

import { useState } from 'react';

export default function HelpPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const faqs = [
    { q: 'Is my money safe while it\'s in escrow?', a: 'Yes. Each deal has its own escrow account at [PARTNER BANK], separate from Tranxactrust\'s money. It\'s only released when the release conditions are met, or refunded under the deal terms you both signed.' },
    { q: 'When do I get my deposit back if the seller declines?', a: 'If the seller declines, the deposit is returned to your wallet immediately.' },
    { q: 'Can I lose part of my deposit?', a: 'Yes, if you withdraw without a valid reason during due diligence.' },
    { q: 'How long do withdrawals take?', a: 'Withdrawals to Nigerian bank accounts typically take 2-24 hours.' },
  ];

  return (
    <div className="p-8 max-w-[900px] mx-auto">
      
      <div className="mb-8">
        <h1 className="text-3xl font-serif text-[#0B3B2E] mb-4">How can we help?</h1>
        <div className="relative">
          <svg className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
          <input type="text" placeholder="Search, for example: when is my deposit refunded?" className="w-full bg-white border border-gray-200 rounded-xl pl-12 pr-4 py-3.5 text-sm focus:outline-none focus:border-[#0B3B2E] shadow-sm" />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { icon: '🔒', title: 'How escrow works', desc: 'Where your money is and when it moves' },
          { icon: '💵', title: 'Deposits and refunds', desc: 'What you get back, and when' },
          { icon: '⚠️', title: 'Forfeits and cancelling', desc: 'When part of a deposit is kept' },
          { icon: '📄', title: 'Disputes', desc: 'Raising one and what happens next' },
        ].map((cat, i) => (
          <div key={i} className="bg-white border border-gray-200 rounded-xl p-5 shadow-sm hover:border-[#0B3B2E] cursor-pointer transition-colors">
            <div className="text-2xl mb-3">{cat.icon}</div>
            <p className="text-sm font-semibold text-gray-900 mb-1">{cat.title}</p>
            <p className="text-xs text-gray-500 leading-relaxed">{cat.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm mb-8">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-serif text-gray-900">Common questions</h3>
        </div>
        <div className="divide-y divide-gray-100">
          {faqs.map((faq, i) => (
            <div key={i} className="p-5">
              <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex justify-between items-center text-left">
                <span className="font-medium text-gray-900 text-sm">{faq.q}</span>
                <span className="text-gray-400 text-lg">{openFaq === i ? '−' : '↓'}</span>
              </button>
              {openFaq === i && (
                <p className="text-sm text-gray-500 mt-3 leading-relaxed">{faq.a}</p>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h3 className="text-lg font-serif text-gray-900 mb-4">Contact us</h3>
          <button className="w-full bg-[#0B3B2E] text-white py-2.5 rounded-md text-sm font-medium mb-4 hover:bg-[#155e4b]">Start a chat</button>
          <div className="space-y-3 text-sm text-gray-600">
            <p className="flex items-center gap-2">✉️ support@tranxactrust.com</p>
            <p className="flex items-center gap-2">📞 [Support Phone] · Mon-Fri 8:00-18:00 WAT</p>
          </div>
          <p className="text-xs text-gray-500 mt-6">We'll never ask for your password, codes or card PIN.</p>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
          <h3 className="text-lg font-serif text-gray-900 mb-4">Your requests</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-4 border-b border-gray-100">
              <div>
                <p className="text-sm font-medium text-gray-900">Transfer on hold · ₦1,500,000</p>
                <p className="text-xs text-gray-500">TKT-30552 · opened 26 Oct</p>
              </div>
              <span className="text-[10px] font-semibold bg-orange-50 text-orange-600 px-2 py-1 rounded">• Waiting on you</span>
            </div>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-sm font-medium text-gray-900">Card top-up reversed</p>
                <p className="text-xs text-gray-500">TKT-29118 · 8 Oct</p>
              </div>
              <span className="text-[10px] font-semibold bg-green-50 text-green-600 px-2 py-1 rounded">• Solved</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}