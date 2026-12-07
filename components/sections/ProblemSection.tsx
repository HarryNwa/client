export function ProblemSection() {
  const problems = [
    {
      title: "Is the seller who they say?",
      usual: "A phone call and a handshake.",
      tranxactrust: "NIN, BVN and CAC checked. Company directors and beneficial owners matched.",
      icon: (
        <svg className="w-8 h-8 text-[#0B3B2E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 9h3.75M15 12h3.75M15 15h3.75M4.5 19.5h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5zm6-10.125a1.875 1.875 0 11-3.75 0 1.875 1.875 0 013.75 0zm1.294 6.336a6.721 6.721 0 01-3.17.789 6.721 6.721 0 01-3.168-.789 3.376 3.376 0 016.338 0z" />
        </svg>
      )
    },
    {
      title: "Is the title real?",
      usual: "A photocopy of a document.",
      tranxactrust: "Searched at the land registry, with encumbrances and overlaps with other listings checked.",
      icon: (
        <svg className="w-8 h-8 text-[#0B3B2E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
        </svg>
      )
    },
    {
      title: "Where does my deposit go?",
      usual: "Straight to the seller, or an agent.",
      tranxactrust: "Into an escrow account for this deal only. It cannot be spent by anyone.",
      icon: (
        <svg className="w-8 h-8 text-[#0B3B2E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
        </svg>
      )
    },
    {
      title: "Who checks the site?",
      usual: "You hope the surveyor is honest.",
      tranxactrust: "Your own surveyor and lawyer join the deal room and check beacons against the survey plan.",
      icon: (
        <svg className="w-8 h-8 text-[#0B3B2E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
        </svg>
      )
    },
    {
      title: "What if it goes wrong?",
      usual: "Money stays frozen. A published dispute process decides in about 10 business days.",
      tranxactrust: "Money stays frozen. A published dispute process decides in about 10 business days.",
      icon: (
        <svg className="w-8 h-8 text-[#0B3B2E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Left Column */}
          <div className="lg:w-1/3">
            <div className="text-sm font-medium text-gray-500 mb-6 flex items-center gap-3">
              <span className="w-4 h-[2px] bg-[#0B3B2E]"></span> Why land deals go wrong
            </div>
            <h2 className="text-[44px] leading-[1.1] font-serif text-[#0B3B2E] mb-6">
              Most losses happen before the money even moves
            </h2>
            <p className="text-gray-600 leading-relaxed">
              A plot is sold twice. A title turns out to be fake. A deposit goes to a person, not a process. Here are five questions every buyer should be able to answer before paying, and what we do about each.
            </p>
          </div>
          
          {/* Right Column */}
          <div className="lg:w-2/3 flex flex-col">
            {problems.map((item, i) => (
              <div key={i} className="group flex flex-col md:flex-row gap-8 py-10 border-b border-gray-200 last:border-0 first:pt-0 hover:bg-gray-50/50 transition-colors rounded-xl px-4 -mx-4">
                <div className="w-24 h-24 bg-[#F4F8F6] group-hover:bg-white rounded-xl flex items-center justify-center shrink-0 border border-[#E0EBE5] transition-colors">
                  {item.icon}
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-2xl text-[#0B3B2E] mb-6">{item.title}</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <p className="text-xs font-semibold text-[#C25838] mb-2">The usual way</p>
                      <p className="text-sm text-gray-500 leading-relaxed">{item.usual}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[#0B3B2E] mb-2">On Tranxactrust</p>
                      <p className="text-sm text-gray-500 leading-relaxed">{item.tranxactrust}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}