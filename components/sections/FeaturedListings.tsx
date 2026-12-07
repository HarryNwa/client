export function FeaturedListings() {
  return (
    <section id="verified-plots" className="py-24 max-w-7xl mx-auto px-4 text-center">
      <h2 className="text-3xl font-serif text-[#0B3B2E] mb-8">Recently verified plots</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
         <div className="h-64 bg-gray-200 rounded-xl"></div>
         <div className="h-64 bg-gray-200 rounded-xl"></div>
         <div className="h-64 bg-gray-200 rounded-xl"></div>
      </div>
    </section>
  );
}