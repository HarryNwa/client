"use client";
import { useState } from 'react';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { q: "Who holds my money?", a: "A partner bank holds it in an escrow account for this deal only. Transactions clear through licensed payment providers. We never hold it ourselves." },
    { q: "What if the seller never replies?", a: "If the seller is unresponsive, the escrow is released back to you after the agreed timeframe." },
    { q: "What if the title turns out to be a problem?", a: "If the title is rejected by the registry, the deal is unwound and you get a full refund." },
    { q: "Do you guarantee the title?", a: "No. The registry check is evidence, not a guarantee. We check it properly, but the registry is the final authority." },
    { q: "How long does a deal take?", a: "A standard deal takes about 3 days for due diligence, and 10 days to a dispute decision." },
    { q: "What happens if a dispute?", a: "An independent dispute process handles it, with a published decision timeline and one appeal." },
    { q: "Can I use this from abroad?", a: "Yes. The entire flow is digital and can be completed from anywhere." },
  ];

  return (
    <section id="faqs" className="py-24 bg-[#F9F9F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <div className="text-sm font-medium text-gray-500 mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0B3B2E]"></span> Questions
            </div>
            <h2 className="text-4xl lg:text-[48px] font-serif text-[#0B3B2E] leading-[1.1] mb-6">
              Things people ask before they start
            </h2>
            <p className="text-sm text-gray-500">
               Still stuck? <a href="#" className="text-[#0B3B2E] underline">Talk to a person</a>
            </p>
          </div>
          
          <div className="lg:w-2/3">
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <div key={i} className="bg-white rounded-xl border border-gray-100 overflow-hidden">
                  <button 
                    onClick={() => setOpenIndex(openIndex === i ? null : i)}
                    className="w-full text-left px-6 py-5 flex justify-between items-center focus:outline-none"
                  >
                    <span className="font-medium text-[#0B3B2E]">{faq.q}</span>
                    <span className="text-gray-400 text-xl">{openIndex === i ? '−' : '+'}</span>
                  </button>
                  {openIndex === i && (
                    <div className="px-6 pb-5 text-sm text-gray-500 leading-relaxed">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}