export function HonestySection() {
  return (
    <section className="py-24 bg-[#0B3B2E] text-white border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left Content */}
          <div className="lg:w-5/12">
            <div className="text-sm font-medium text-gray-300 mb-6 flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-[#C8A96A]"></span> What we do not do
            </div>
            <h2 className="text-4xl lg:text-[52px] font-serif leading-[1.1]">
              We would rather be clear than sound perfect.
            </h2>
          </div>

          {/* Right Content */}
          <div className="lg:w-7/12 flex flex-col pt-2">
            
            <div className="flex gap-6 items-start py-6 border-b border-white/10 first:pt-0">
               <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center shrink-0 mt-1">
                  <svg className="w-4 h-4 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                     <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
               </div>
               <p className="text-[17px] text-gray-200 leading-relaxed">
                 We do not guarantee title. We tell you what we checked and what we could not confirm.
               </p>
            </div>

            <div className="flex gap-6 items-start py-6 border-b border-white/10">
               <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center shrink-0 mt-1">
                  <svg className="w-4 h-4 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                     <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
               </div>
               <p className="text-[17px] text-gray-200 leading-relaxed">
                 We do not hold your money in our own account.
               </p>
            </div>

            <div className="flex gap-6 items-start py-6">
               <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center shrink-0 mt-1">
                  <svg className="w-4 h-4 text-white/50" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                     <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
               </div>
               <p className="text-[17px] text-gray-200 leading-relaxed">
                 We do not take a side in a dispute. We follow the published rules.
               </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}