import { Button } from '@/components/ui/Button';

export function PlainLanguageSection() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      {/* Background Image Setup */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('/assets/hero-image.jpg')] bg-cover bg-center"></div>
        {/* Dark overlay specifically on the left side for the text */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0B3B2E]/95 via-[#0B3B2E]/80 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Left Content */}
          <div className="lg:w-1/2 text-white">
            <div className="text-sm font-medium mb-6 flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-[#C8A96A]"></span> The verification report
            </div>
            <h2 className="text-[40px] lg:text-[56px] font-serif leading-[1.05] mb-6">
              Read it in plain<br/>language before<br/>you pay anything
            </h2>
            <p className="text-gray-300 text-[17px] leading-relaxed max-w-md mb-8">
              Every plot comes with a report that says what was checked, when, and what we could not confirm. If something is missing, it says so.
            </p>
            <Button className="bg-[#C8A96A] hover:bg-[#b0955b] text-[#0B3B2E] font-semibold px-6 py-6 rounded-lg">
              See a sample report
            </Button>
          </div>

          {/* Right Content - Mockup Card */}
          <div className="lg:w-1/2 w-full max-w-lg mx-auto lg:mx-0">
            <div className="bg-white rounded-xl shadow-2xl overflow-hidden text-[#1A1A1A]">
              
              {/* Header */}
              <div className="p-6 border-b border-gray-100 flex justify-between items-start">
                <div>
                  <p className="text-xs font-medium text-gray-500 mb-1">Verification report</p>
                  <h3 className="text-xl font-bold">600 sqm plot, Abijo GRA</h3>
                </div>
                <span className="bg-[#E6F0EB] text-[#0B3B2E] text-xs font-bold px-2 py-1 rounded">Registry-verified</span>
              </div>

              {/* Body */}
              <div className="p-6">
                {/* Top Data Grid */}
                <div className="flex gap-4 mb-6">
                  {/* Map Graphic Placeholder */}
                  <div className="w-24 h-24 bg-[#E6F0EB] rounded-lg relative overflow-hidden shrink-0 border border-[#0B3B2E]/10">
                    {/* Drawing the plot shape inside the map */}
                    <div className="absolute inset-4 border border-dashed border-[#0B3B2E] bg-[#C25838]/20 flex items-center justify-center">
                      <span className="text-[10px] text-[#0B3B2E] text-center leading-tight">600<br/>sqm</span>
                    </div>
                  </div>
                  
                  {/* Details List */}
                  <div className="flex-1 text-sm">
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-500">Title</span>
                      <span className="font-semibold">Certificate of Occupancy</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-500">Centre</span>
                      <span className="font-semibold">6.4521° N, 3.6015° E</span>
                    </div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-500">Area</span>
                      <span className="font-semibold">600 sqm</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Checked</span>
                      <span className="font-semibold">12 Oct 2026</span>
                    </div>
                  </div>
                </div>

                {/* Checks List */}
                <div className="space-y-3 border-t border-gray-100 pt-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-700">Owner matches registry record</span>
                    <span className="text-[#0B3B2E] font-bold text-xs bg-[#E6F0EB] px-2 py-1 rounded">Confirmed</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-700">Mortgage or caveat on the title</span>
                    <span className="text-[#0B3B2E] font-bold text-xs bg-[#E6F0EB] px-2 py-1 rounded">None found</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-700">Overlap with other listings</span>
                    <span className="text-[#0B3B2E] font-bold text-xs bg-[#E6F0EB] px-2 py-1 rounded">Clear</span>
                  </div>
                  <div className="flex justify-between items-center text-sm border-t border-gray-100 pt-3">
                    <span className="text-gray-700">Survey beacons</span>
                    <span className="text-blue-600 font-medium text-xs cursor-pointer hover:underline">Unlock after acceptance</span>
                  </div>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}