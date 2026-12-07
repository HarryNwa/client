export function SecuritySection() {
  return (
    <section id="security" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <div className="text-sm font-medium text-gray-500 mb-6 flex items-center gap-3">
            <span className="w-4 h-[2px] bg-[#0B3B2E]"></span> Security and compliance
          </div>
          <h2 className="text-4xl md:text-[44px] font-serif text-[#0B3B2E] leading-[1.1] mb-4">
            Built so that trust does not<br/>depend on anyone's word
          </h2>
          <p className="text-gray-600 max-w-2xl">
            Land fraud usually needs only one person to be careless. We design for that, with more than one check on every step that matters.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1 - Spans 2 columns */}
          <div className="group bg-white p-8 rounded-2xl border border-gray-200 shadow-sm hover:bg-[#0B3B2E] hover:border-[#0B3B2E] transition-all duration-300 cursor-pointer col-span-1 md:col-span-2 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-serif text-[#0B3B2E] group-hover:text-white mb-3 transition-colors">Identity, checked properly</h3>
              <p className="text-sm text-gray-500 group-hover:text-gray-300 mb-6 transition-colors">Every seller is checked against NIN, BVN and CAC records. Companies are matched to their directors and beneficial owners.</p>
            </div>
            <div className="bg-gray-50 group-hover:bg-white/10 rounded-xl p-5 border border-gray-100 group-hover:border-white/10 flex flex-col gap-4 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-200 group-hover:bg-white/20 rounded-lg transition-colors"></div>
                <div>
                  <p className="text-sm font-semibold text-[#0B3B2E] group-hover:text-white transition-colors">Okafor Land Holdings Ltd</p>
                  <div className="w-48 h-1.5 bg-gray-200 group-hover:bg-white/20 rounded-full mt-2 transition-colors"></div>
                </div>
              </div>
              <div className="flex gap-2 flex-wrap">
                <span className="bg-[#E6F0EB] text-[#0B3B2E] group-hover:bg-[#C8A96A] text-[10px] font-bold px-2 py-1 rounded transition-colors">NIN matched</span>
                <span className="bg-[#E6F0EB] text-[#0B3B2E] group-hover:bg-[#C8A96A] text-[10px] font-bold px-2 py-1 rounded transition-colors">BVN matched</span>
                <span className="bg-[#E6F0EB] text-[#0B3B2E] group-hover:bg-[#C8A96A] text-[10px] font-bold px-2 py-1 rounded transition-colors">CAC RC 1849302</span>
                <span className="bg-[#E6F0EB] text-[#0B3B2E] group-hover:bg-[#C8A96A] text-[10px] font-bold px-2 py-1 rounded transition-colors">2 directors verified</span>
              </div>
            </div>
          </div>

          {/* Card 2 - Always Dark Green, hovers slightly lighter */}
          <div className="group bg-[#0B3B2E] text-white p-8 rounded-2xl flex flex-col justify-between shadow-sm hover:bg-[#155e4b] transition-all duration-300 cursor-pointer">
            <div>
              <h3 className="text-2xl font-serif mb-3">Escrow at a partner bank</h3>
              <p className="text-sm text-gray-300 mb-8 leading-relaxed">Deal money sits with [PARTNER BANK], in an account for that deal only. It is never mixed with our own funds.</p>
            </div>
            <div className="grid grid-cols-2 gap-2">
               <div className="bg-white/10 p-3 rounded-lg border border-white/10 group-hover:bg-white/20 transition-colors">
                  <p className="text-xs text-gray-400 mb-1">Deal DL-4471 account</p>
                  <p className="font-semibold text-sm">₦2,350,000</p>
               </div>
               <div className="p-3 rounded-lg border border-dashed border-white/20">
                  <p className="text-xs text-gray-400 mb-1">Tranxactrust's own funds</p>
                  <p className="font-semibold text-sm">Kept apart</p>
               </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="group bg-white p-8 rounded-2xl border border-gray-200 shadow-sm hover:bg-[#0B3B2E] hover:border-[#0B3B2E] transition-all duration-300 cursor-pointer">
            <h3 className="text-2xl font-serif text-[#0B3B2E] group-hover:text-white mb-3 transition-colors">Registry-checked titles</h3>
            <p className="text-sm text-gray-500 group-hover:text-gray-300 mb-8 transition-colors">Each listing is searched at the land registry, then compared against other listings for overlaps and double sales.</p>
            <div className="w-24 h-24 rounded-full border border-[#0B3B2E] group-hover:border-white text-[#0B3B2E] group-hover:text-white flex items-center justify-center text-center text-[10px] font-medium leading-tight mx-auto transition-colors">
              Registry<br/>searched<br/><span className="text-xs mt-1">12 Oct 2026</span>
            </div>
          </div>

          {/* Card 4 */}
          <div className="group bg-white p-8 rounded-2xl border border-gray-200 shadow-sm hover:bg-[#0B3B2E] hover:border-[#0B3B2E] transition-all duration-300 cursor-pointer">
            <h3 className="text-2xl font-serif text-[#0B3B2E] group-hover:text-white mb-3 transition-colors">Two-step sign-in and device checks</h3>
            <p className="text-sm text-gray-500 group-hover:text-gray-300 mb-8 transition-colors">A code for every sign-in and withdrawal. Withdrawals pause for 24 hours after a password reset.</p>
            <div className="flex gap-2">
               <div className="w-12 h-14 border border-gray-300 group-hover:border-white/30 rounded-md flex items-center justify-center text-xl font-serif text-[#0B3B2E] group-hover:text-white transition-colors">4</div>
               <div className="w-12 h-14 border border-gray-300 group-hover:border-white/30 rounded-md flex items-center justify-center text-xl font-serif text-[#0B3B2E] group-hover:text-white transition-colors">8</div>
               <div className="w-12 h-14 border border-gray-300 group-hover:border-white/30 rounded-md flex items-center justify-center text-xl font-serif text-[#0B3B2E] group-hover:text-white transition-colors">2</div>
               <div className="w-12 h-14 border border-gray-300 group-hover:border-white/30 rounded-md transition-colors"></div>
               <div className="w-12 h-14 border border-gray-300 group-hover:border-white/30 rounded-md transition-colors"></div>
            </div>
          </div>

          {/* Card 5 */}
          <div className="group bg-white p-8 rounded-2xl border border-gray-200 shadow-sm hover:bg-[#0B3B2E] hover:border-[#0B3B2E] transition-all duration-300 cursor-pointer">
            <h3 className="text-2xl font-serif text-[#0B3B2E] group-hover:text-white mb-3 transition-colors">Staff see less than you think</h3>
            <p className="text-sm text-gray-500 group-hover:text-gray-300 mb-8 transition-colors">Personal data is masked for our own team. Revealing it needs a reason, and every reveal is logged.</p>
            <div className="space-y-2">
               <div className="flex justify-between items-center bg-gray-50 group-hover:bg-white/10 border border-gray-100 group-hover:border-white/10 p-3 rounded-lg transition-colors">
                  <span className="text-xs text-gray-500 group-hover:text-gray-400 transition-colors">Name</span>
                  <span className="font-mono text-sm font-semibold text-[#0B3B2E] group-hover:text-white transition-colors">A*** O****</span>
               </div>
               <div className="flex justify-between items-center bg-gray-50 group-hover:bg-white/10 border border-gray-100 group-hover:border-white/10 p-3 rounded-lg transition-colors">
                  <span className="text-xs text-gray-500 group-hover:text-gray-400 transition-colors">BVN</span>
                  <span className="font-mono text-sm font-semibold text-[#0B3B2E] group-hover:text-white transition-colors">**** **** 4471</span>
               </div>
            </div>
          </div>

          {/* Card 6 */}
          <div className="group bg-white p-8 rounded-2xl border border-gray-200 shadow-sm hover:bg-[#0B3B2E] hover:border-[#0B3B2E] transition-all duration-300 cursor-pointer md:col-span-2 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-serif text-[#0B3B2E] group-hover:text-white mb-3 transition-colors">Regulatory reporting built in</h3>
              <p className="text-sm text-gray-500 group-hover:text-gray-300 mb-6 transition-colors">Threshold and suspicious-activity reporting, evidence packages and audit logs are part of the system, not an afterthought.</p>
            </div>
             <div className="space-y-2">
                <div className="flex gap-4 items-center bg-gray-50 group-hover:bg-white/10 border border-gray-100 group-hover:border-white/10 p-3 rounded-lg text-xs text-gray-500 group-hover:text-gray-300 transition-colors">
                   <span className="font-mono text-[10px]">09:41:07</span> Identity revealed by compliance officer, reason recorded
                </div>
                <div className="flex gap-4 items-center bg-gray-50 group-hover:bg-white/10 border border-gray-100 group-hover:border-white/10 p-3 rounded-lg text-xs text-gray-500 group-hover:text-gray-300 transition-colors">
                   <span className="font-mono text-[10px]">09:42:15</span> Evidence package exported for DL-4471
                </div>
             </div>
          </div>
          
          {/* Card 7 - Yellow */}
          <div className="group bg-[#FBF7EC] p-8 rounded-2xl border border-[#F0E6D2] hover:bg-[#0B3B2E] hover:border-[#0B3B2E] transition-all duration-300 cursor-pointer flex flex-col justify-center">
            <div className="text-[#A88C52] group-hover:text-white mb-4 transition-colors">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" /></svg>
            </div>
            <p className="text-sm text-[#5C502F] group-hover:text-gray-300 leading-relaxed font-medium transition-colors">Your data is handled under the Nigeria Data Protection Act. Funds are securely held at our Partnered Bank.</p>
          </div>

        </div>
      </div>
    </section>
  );
}