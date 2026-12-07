import Image from 'next/image';

export function RecentlyVerifiedSection() {
  const properties = [
    { img: '/assets/land3.jpg', title: 'Plot 14, Lekki Phase 1', price: '₦48,500,000', desc: '600 sqm residential plot', location: 'Lekki, Lagos', status: 'C of O' },
    { img: '/assets/land4.jpg', title: 'Block B, Abijo GRA', price: '₦32,000,000', desc: '450 sqm residential plot', location: 'Abijo, Lagos', status: 'Excision' },
    { img: '/assets/land5.jpg', title: 'Plot 4, Ibeju-Lekki', price: '₦18,750,000', desc: '1 plot, with C of O', location: 'Ibeju-Lekki, Lagos', status: "Governor's Consent" },
  ];

  return (
    <section id="listings" className="py-24 bg-[#F9F9F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <div className="text-sm font-medium text-gray-500 mb-4 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0B3B2E]"></span> Verified listings
            </div>
            <h2 className="text-4xl lg:text-[48px] font-serif text-[#0B3B2E]">Recently verified plots</h2>
          </div>
          <a href="#" className="text-sm font-semibold text-[#0B3B2E] border-b border-[#0B3B2E] pb-1 hover:text-[#155e4b]">See all listings</a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {properties.map((prop, i) => (
            <div key={i} className="bg-white rounded-xl overflow-hidden border border-gray-100 shadow-sm group cursor-pointer hover:shadow-lg transition-shadow">
              <div className="h-48 relative overflow-hidden">
                <Image src={prop.img} alt={prop.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-[#0B3B2E] text-lg mb-1">{prop.price}</h3>
                <p className="text-sm text-gray-500 mb-4">{prop.desc}</p>
                <div className="flex justify-between items-center text-xs text-gray-400">
                  <span className="flex items-center gap-1">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /></svg>
                    {prop.location}
                  </span>
                  <span className="bg-gray-100 px-2 py-1 rounded">{prop.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}