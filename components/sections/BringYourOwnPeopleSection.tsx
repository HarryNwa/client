export function BringYourOwnPeopleSection() {
  return (
    <section id="for-sellers" className="py-24 bg-[#F9F9F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left Content */}
          <div className="lg:w-1/2">
            <div className="text-sm font-medium text-[#0B3B2E] mb-6 flex items-center gap-3">
              <span className="w-6 h-[1.5px] bg-[#0B3B2E]"></span> Buying from far away
            </div>
            <h2 className="text-[40px] lg:text-[52px] font-serif text-[#0B3B2E] leading-[1.1] mb-6">
              Bring your own<br/>people
            </h2>
            <p className="text-gray-600 text-[17px] mb-10 max-w-md leading-relaxed">
              Many buyers live abroad or in another city. The deal room is built so you never need to be on the plot to be sure of it.
            </p>

            <ul className="space-y-8">
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-full border border-[#0B3B2E]/20 flex items-center justify-center text-[#0B3B2E] shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-[#0B3B2E] mb-1">Your lawyer gets a seat</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">They read documents and upload advice. They see everything, and they cannot move money.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-full border border-[#0B3B2E]/20 flex items-center justify-center text-[#0B3B2E] shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-[#0B3B2E] mb-1">Your surveyor checks the beacons</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">Beacon coordinates unlock after the seller accepts, so your surveyor can compare them to the survey plan.</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-full border border-[#0B3B2E]/20 flex items-center justify-center text-[#0B3B2E] shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L6.832 19.82a4.5 4.5 0 01-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 011.13-1.897L16.863 4.487zm0 0L19.5 7.125" /></svg>
                </div>
                <div>
                  <h4 className="font-bold text-[#0B3B2E] mb-1">Sign from anywhere</h4>
                  <p className="text-sm text-gray-500 leading-relaxed">The sale agreement is signed online with a two-step code. The time, device and place are recorded.</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Right Content - Map Mockup */}
          <div className="lg:w-1/2 w-full relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl relative bg-gray-200 aspect-square lg:aspect-[4/5]">
              {/* Background Map Image */}
              <div className="absolute inset-0 bg-[url('/assets/land-map.jpg')] bg-cover bg-center"></div>
              
              {/* Map Labels & Pins */}
              <div className="absolute top-4 left-4 bg-[#0B3B2E] text-white text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-2">
                <span className="w-1.5 h-1.5 bg-[#C8A96A] rounded-full"></span> On site in Lekki, you in London
              </div>

              {/* Drawing the dashed triangle lines connecting pins */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ stroke: 'white', strokeWidth: 2, strokeDasharray: '4 4' }}>
                 <line x1="30%" y1="30%" x2="70%" y2="30%" />
                 <line x1="70%" y1="30%" x2="80%" y2="60%" />
                 <line x1="80%" y1="60%" x2="30%" y2="30%" />
              </svg>

              {/* Pins */}
              <div className="absolute top-[28%] left-[28%] flex items-center gap-2 -translate-x-1/2 -translate-y-1/2">
                 <div className="w-4 h-4 bg-white rounded-full border-[3px] border-[#C8A96A] shadow"></div>
                 <span className="text-xs font-bold text-white drop-shadow-md">PB 1 found</span>
              </div>
              <div className="absolute top-[28%] left-[68%] flex items-center gap-2 -translate-x-1/2 -translate-y-1/2">
                 <div className="w-4 h-4 bg-white rounded-full border-[3px] border-[#C8A96A] shadow"></div>
                 <span className="text-xs font-bold text-white drop-shadow-md">PB 2 found</span>
              </div>
              <div className="absolute top-[58%] left-[78%] flex items-center gap-2 -translate-x-1/2 -translate-y-1/2">
                 <div className="w-4 h-4 bg-white rounded-full border-[3px] border-[#C8A96A] shadow"></div>
                 <span className="text-xs font-bold text-white drop-shadow-md">PB 4</span>
              </div>

              {/* Deal Room Floating Card */}
              <div className="absolute bottom-6 right-6 bg-white rounded-xl shadow-2xl p-4 w-64 border border-gray-100">
                 <p className="text-xs font-semibold text-gray-800 mb-3">Deal room</p>
                 <div className="space-y-3">
                    <div className="flex items-center gap-3">
                       <div className="w-8 h-8 rounded bg-[#0B3B2E] text-white flex items-center justify-center text-[10px] font-bold">TA</div>
                       <div>
                          <p className="text-xs font-semibold text-gray-800">You</p>
                          <p className="text-[10px] text-gray-500">London, signs and pays</p>
                       </div>
                    </div>
                    <div className="flex items-center gap-3">
                       <div className="w-8 h-8 rounded bg-[#E4D5B3] text-[#5C502F] flex items-center justify-center text-[10px] font-bold">AN</div>
                       <div>
                          <p className="text-xs font-semibold text-gray-800">Your lawyer</p>
                          <p className="text-[10px] text-gray-500">Lagos, reads and advises</p>
                       </div>
                    </div>
                    <div className="flex items-center gap-3">
                       <div className="w-8 h-8 rounded bg-gray-200 text-gray-600 flex items-center justify-center text-[10px] font-bold">KB</div>
                       <div>
                          <p className="text-xs font-semibold text-gray-800">Your surveyor</p>
                          <p className="text-[10px] text-gray-500">On the plot, checks beacons</p>
                       </div>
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