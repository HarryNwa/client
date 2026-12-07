export function DealRoomSection() {
  return (
    <section className="py-24 bg-[#0B3B2E] text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          {/* Left Content */}
          <div className="lg:w-[45%]">
            <div className="text-sm font-medium text-[#C8A96A] mb-6 flex items-center gap-3">
              <span className="w-4 h-[2px] bg-[#C8A96A]"></span> Inside a deal
            </div>
            <h2 className="text-4xl lg:text-[44px] font-serif leading-[1.1] mb-6">
              One room for the whole deal
            </h2>
            <p className="text-gray-300 text-lg mb-8 leading-relaxed">
              No more chasing documents across WhatsApp, email and a lawyer's office. Everything about the purchase lives in one place, with a time stamp on every action.
            </p>
            <ul className="space-y-4 text-sm text-gray-200">
               <li className="flex gap-3 items-center"><span className="text-white text-lg">✓</span> A checklist that tells each side what is due and by when.</li>
               <li className="flex gap-3 items-center"><span className="text-white text-lg">✓</span> Documents unlock as the deal progresses, including exact beacon coordinates after acceptance.</li>
               <li className="flex gap-3 items-center"><span className="text-white text-lg">✓</span> Messages with the seller, recorded for the deal.</li>
               <li className="flex gap-3 items-center"><span className="text-white text-lg">✓</span> Your lawyer and surveyor can read and upload. They cannot move money.</li>
            </ul>
          </div>

          {/* Right Mockup - Pure CSS */}
          <div className="lg:w-[55%] w-full relative">
             <div className="bg-[#FAFAFA] rounded-xl shadow-2xl overflow-hidden text-[#1A1A1A] text-sm w-full">
                
                {/* Header */}
                <div className="p-6 border-b border-gray-200">
                   <div className="flex justify-between items-start mb-4">
                      <div className="flex gap-4 items-center">
                         <div className="w-16 h-12 bg-green-800 rounded"></div>
                         <div>
                            <p className="text-xs text-gray-500">Deal DL-4471 with Okafor Land Holdings</p>
                            <h4 className="font-serif text-xl font-semibold">600 sqm plot, Abijo GRA</h4>
                         </div>
                      </div>
                      <div className="text-right">
                         <p className="text-xs text-gray-400 mb-1">In escrow</p>
                         <p className="font-bold text-lg">₦2,350,000</p>
                      </div>
                   </div>
                   
                   {/* Progress Bar */}
                   <div className="flex gap-1 mb-2">
                      <div className="h-2 flex-1 bg-[#0B3B2E] rounded-l-full"></div>
                      <div className="h-2 flex-1 bg-[#C8A96A]"></div>
                      <div className="h-2 flex-1 bg-gray-200"></div>
                      <div className="h-2 flex-1 bg-gray-200"></div>
                      <div className="h-2 flex-1 bg-gray-200 rounded-r-full"></div>
                   </div>
                   <div className="flex justify-between text-[10px] text-gray-400 font-medium">
                      <span className="text-[#0B3B2E]">Accepted</span>
                      <span className="text-[#C8A96A]">Due diligence, day 7 of 14</span>
                      <span>Sign</span>
                      <span>Registration</span>
                      <span>Released</span>
                   </div>
                </div>

                {/* Body Grid */}
                <div className="grid grid-cols-2 divide-x divide-gray-200">
                   {/* Left: Checklist */}
                   <div className="p-6">
                      <h5 className="font-semibold mb-4 text-gray-800">Checklist</h5>
                      <div className="space-y-3">
                         <div className="flex justify-between items-center bg-gray-50 p-2 rounded border border-gray-100">
                            <div className="flex items-center gap-2">
                               <span className="text-[10px] font-bold text-green-700 bg-green-100 px-1.5 py-0.5 rounded">Done</span>
                               <span>Title search at Lands Bureau</span>
                            </div>
                            <span className="text-xs text-gray-400">22 Oct</span>
                         </div>
                         <div className="flex justify-between items-center bg-gray-50 p-2 rounded border border-gray-100">
                            <div className="flex items-center gap-2">
                               <span className="text-[10px] font-bold text-green-700 bg-green-100 px-1.5 py-0.5 rounded">Done</span>
                               <span>Tax clearance</span>
                            </div>
                            <span className="text-xs text-gray-400">25 Oct</span>
                         </div>
                         <div className="flex justify-between items-center bg-yellow-50 p-2 rounded border border-yellow-200">
                            <div className="flex items-center gap-2">
                               <span className="text-[10px] font-bold text-yellow-700 bg-yellow-200 px-1.5 py-0.5 rounded">You</span>
                               <span className="font-medium">Site inspection with your surveyor</span>
                            </div>
                            <span className="text-xs text-gray-400">30 Oct</span>
                         </div>
                         <div className="flex justify-between items-center bg-gray-50 p-2 rounded border border-gray-100">
                            <div className="flex items-center gap-2">
                               <span className="text-[10px] font-bold text-gray-500 bg-gray-200 px-1.5 py-0.5 rounded">Seller</span>
                               <span>Governor's consent filed</span>
                            </div>
                            <span className="text-xs text-gray-400">1 Nov</span>
                         </div>
                      </div>
                   </div>

                   {/* Right: Sidebar */}
                   <div className="p-6 bg-gray-50/50">
                      <h5 className="font-semibold mb-4 text-gray-800">In this deal</h5>
                      <div className="space-y-4 mb-6">
                         <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded bg-[#0B3B2E] text-white flex items-center justify-center text-xs font-bold">TA</div>
                            <div>
                               <p className="font-medium text-sm">Toluwani A.</p>
                               <p className="text-xs text-gray-500">Buyer, you</p>
                            </div>
                         </div>
                         <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded bg-[#E4D5B3] text-[#5C502F] flex items-center justify-center text-xs font-bold">AN</div>
                            <div>
                               <p className="font-medium text-sm">Adaeze N.</p>
                               <p className="text-xs text-gray-500">Your lawyer, can't move money</p>
                            </div>
                         </div>
                         <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded bg-gray-200 text-gray-600 flex items-center justify-center text-xs font-bold">KB</div>
                            <div>
                               <p className="font-medium text-sm">Kunle B.</p>
                               <p className="text-xs text-gray-500">Your surveyor</p>
                            </div>
                         </div>
                      </div>

                      <div className="bg-white border border-gray-200 p-3 rounded-lg text-xs">
                         <p className="font-semibold mb-1">Kunle B., 09:14</p>
                         <p className="text-gray-500">All four beacons found and match the survey plan.</p>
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