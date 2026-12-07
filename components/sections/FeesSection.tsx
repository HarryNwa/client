export function FeesSection() {
  return (
    <section id="fees" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left Content */}
          <div className="lg:w-[40%]">
            <div className="text-sm font-medium text-[#0B3B2E] mb-6 flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-[#0B3B2E]"></span> Fees
            </div>
            <h2 className="text-[40px] lg:text-[52px] font-serif text-[#0B3B2E] leading-[1.1] mb-6">
              You see every fee<br/>before you commit
            </h2>
            <p className="text-gray-600 text-[17px] leading-relaxed max-w-md">
              No percentage hidden in an exchange rate, no surprise at the end. Each deal shows its fees on the offer screen, split between buyer and seller as agreed.
            </p>
          </div>
          
          {/* Right Content - Fees Card */}
          <div className="lg:w-[60%] w-full">
            <div className="bg-[#F9F9F8] rounded-2xl p-8 md:p-10 border border-gray-100">
              <h3 className="font-bold text-[#0B3B2E] mb-6">What it costs</h3>
              
              <div className="flex flex-col">
                {/* Fee Rows with Dotted Lines */}
                <div className="flex justify-between items-center py-4 border-b border-dashed border-gray-300">
                  <span className="text-gray-600 text-sm">Searching and reading reports</span>
                  <span className="font-semibold text-[#0B3B2E] text-sm">Free</span>
                </div>
                
                <div className="flex justify-between items-center py-4 border-b border-dashed border-gray-300">
                  <span className="text-gray-600 text-sm">Funding by bank transfer</span>
                  <span className="font-semibold text-[#0B3B2E] text-sm">Free</span>
                </div>

                <div className="flex justify-between items-center py-4 border-b border-dashed border-gray-300">
                  <span className="text-gray-600 text-sm">Funding by card</span>
                  <span className="font-semibold text-[#0B3B2E] text-sm">
                    <span className="text-gray-400 font-normal mr-2">[CARD FEE]%</span>
                  </span>
                </div>

                <div className="flex justify-between items-center py-4 border-b border-dashed border-gray-300">
                  <span className="text-gray-600 text-sm">Escrow fee on a completed deal</span>
                  <span className="font-semibold text-[#0B3B2E] text-sm">
                    <span className="text-gray-400 font-normal mr-2">[ESCROW FEE]% of price</span>
                  </span>
                </div>

                <div className="flex justify-between items-center py-4">
                  <span className="text-gray-600 text-sm">Listing a plot (sellers)</span>
                  <span className="font-semibold text-[#0B3B2E] text-sm">
                    <span className="text-gray-400 font-normal mr-2">[LISTING FEE]</span>
                  </span>
                </div>
              </div>

              <p className="text-xs text-gray-500 mt-6 pt-4">
                Fees are shown on the offer screen before you pay anything.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}