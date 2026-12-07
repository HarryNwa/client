export function EscrowSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left Visual - Flow Diagram Card */}
          <div className="lg:w-[55%] w-full">
             <div className="bg-white rounded-[24px] shadow-[0_4px_20px_rgb(0,0,0,0.05)] border border-gray-100 p-8 md:p-10">
                
                {/* Flow Diagram */}
                <div className="flex justify-between items-center mb-10 relative px-2">
                   
                   {/* You Card */}
                   <div className="flex flex-col items-center z-10 bg-white">
                     <div className="w-16 h-16 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 mb-3 bg-white">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                           <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                        </svg>
                     </div>
                     <span className="text-sm font-bold text-[#0B3B2E]">You</span>
                     <span className="text-xs text-gray-500 mt-1">Pay in stages</span>
                   </div>

                   {/* Green Arrow Right */}
                   <div className="text-[#0B3B2E] z-0 px-2 flex-1 flex justify-end">
                     <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                     </svg>
                   </div>

                   {/* Escrow Card (Dark Green) */}
                   <div className="bg-[#0B3B2E] text-white rounded-xl p-6 flex flex-col items-center justify-center shadow-lg w-[220px] text-center z-10 shrink-0">
                      <svg className="w-6 h-6 mb-3 text-[#C8A96A]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                         <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                      </svg>
                      <span className="text-[15px] font-bold leading-tight mb-2">Escrow account for<br/>this deal</span>
                      <span className="text-[11px] text-gray-300 leading-tight">Held at [PARTNER BANK].<br/>Nobody can move it, not the<br/>seller, not us.</span>
                   </div>

                   {/* Green Arrow Right */}
                   <div className="text-[#0B3B2E] z-0 px-2 flex-1 flex justify-start">
                     <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                     </svg>
                   </div>

                   {/* Seller Card */}
                   <div className="flex flex-col items-center z-10 bg-white">
                     <div className="w-16 h-16 rounded-full bg-[#E6F0EB] flex items-center justify-center text-[#0B3B2E] mb-3">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                           <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                        </svg>
                     </div>
                     <span className="text-sm font-bold text-[#0B3B2E]">Seller</span>
                     <span className="text-[10px] text-gray-500 mt-1 text-center leading-tight">Paid only on proven<br/>completion</span>
                   </div>
                </div>

                {/* Refund Warning */}
                <div className="border border-dashed border-[#E8AFA4] bg-[#FFF9F8] rounded-lg p-4 flex gap-3 mb-8 items-center">
                   <svg className="w-5 h-5 text-[#C25838] shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 15L3 9m0 0l6-6M3 9h12a6 6 0 010 12h-3" />
                   </svg>
                   <p className="text-[13px] text-[#C25838] leading-tight">Back to you automatically if the seller doesn't reply in <strong>72 hours</strong>, or if due diligence finds a valid problem.</p>
                </div>

                {/* Progress Bar */}
                <div className="flex w-full h-2.5 mb-6">
                   <div className="w-[5%] bg-[#C25838] rounded-l-full"></div>
                   <div className="w-[45%] bg-[#0B3B2E]"></div>
                   <div className="w-[50%] bg-[#DCE6E2] rounded-r-full"></div>
                </div>

                {/* Stage Details */}
                <div className="flex justify-between text-sm">
                   <div className="w-[30%]">
                      <p className="text-[#C25838] font-semibold mb-1 text-[11px]">Deposit, 5%</p>
                      <p className="font-sans text-[17px] font-bold text-[#0B3B2E] mb-1">₦2,350,000</p>
                      <p className="text-[11px] text-gray-500 leading-tight">Held when you make the<br/>offer</p>
                   </div>
                   <div className="w-[30%]">
                      <p className="text-[#0B3B2E] font-semibold mb-1 text-[11px]">Stage 1, 45%</p>
                      <p className="font-sans text-[17px] font-bold text-[#0B3B2E] mb-1">₦21,150,000</p>
                      <p className="text-[11px] text-gray-500 leading-tight">Paid in when you sign</p>
                   </div>
                   <div className="w-[30%]">
                      <p className="text-gray-500 font-semibold mb-1 text-[11px]">Stage 2, 50%</p>
                      <p className="font-sans text-[17px] font-bold text-[#0B3B2E] mb-1">₦23,500,000</p>
                      <p className="text-[11px] text-gray-500 leading-tight">Paid in when it's registered</p>
                   </div>
                </div>

             </div>
          </div>

          {/* Right Content */}
          <div className="lg:w-[45%]">
            <div className="text-sm font-medium text-[#0B3B2E] mb-4 flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-[#0B3B2E]"></span> Your money
            </div>
            <h2 className="text-[40px] lg:text-[54px] font-serif text-[#0B3B2E] leading-[1.05] mb-6">
              Know where every<br/>naira is, at every<br/>stage
            </h2>
            <p className="text-gray-600 text-[17px] mb-8 leading-relaxed max-w-lg">
              Each deal has its own escrow account. You pay in stages, and every stage is tied to something the seller has to prove first.
            </p>
            <ul className="space-y-5 text-[15px] text-gray-600">
               <li className="flex gap-3 items-start">
                  <span className="text-[#0B3B2E] font-bold mt-[2px]">✓</span> 
                  <span className="leading-relaxed max-w-md">If the seller does not reply, the deposit returns to you automatically.</span>
               </li>
               <li className="flex gap-3 items-start">
                  <span className="text-[#0B3B2E] font-bold mt-[2px]">✓</span> 
                  <span className="leading-relaxed max-w-md">Withdraw during due diligence for a valid reason and you get a full refund.</span>
               </li>
               <li className="flex gap-3 items-start">
                  <span className="text-[#0B3B2E] font-bold mt-[2px]">✓</span> 
                  <span className="leading-relaxed max-w-md">Money you can spend is always kept separate from money committed to a deal.</span>
               </li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}