export function WhyTranxactrustSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl font-serif text-[#0B3B2E] mb-6">
            Most losses happen before the money even moves
          </h2>
          <p className="text-gray-600 mb-8">
            A plot sold twice. A title that turns out to be fake. A family dispute nobody mentioned. The same five questions every buyer should be able to answer before paying, and that we do before listing.
          </p>
        </div>
        
        <div className="space-y-6">
          {[
            { title: "Is the seller who they say?", desc: "Verified by ID, BVN, and liveness checks." },
            { title: "Is the title real?", desc: "Checked against state land registries." },
            { title: "Where does my deposit go?", desc: "Held in a regulated escrow account." },
            { title: "Who checks the site?", desc: "A licensed surveyor maps the coordinates." },
          ].map((item, i) => (
            <div key={i} className="flex gap-4 p-6 bg-white rounded-xl shadow-sm border border-gray-100">
              <div className="flex-shrink-0 w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center">
                <span className="text-[#0B3B2E] font-bold">{i + 1}</span>
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-1">{item.title}</h4>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}