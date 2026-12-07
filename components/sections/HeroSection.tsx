import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { Navbar } from '../layout/Navbar';

export function HeroSection() {
  return (
    <div className="relative bg-brand-dark">
      <Navbar />
      <section className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 flex flex-col justify-center overflow-hidden min-h-[90vh]">
        
        {/* Background Image & Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 via-brand-dark/80 to-transparent z-10" />
          <Image
            src="/assets/hero-image.jpg"
            alt="Aerial view of land"
            fill
            className="object-cover object-center"
            priority
          />
        </div>

        {/* Content Container */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex flex-col lg:flex-row gap-12 mt-12">
          
          {/* Left Side */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center">
            <span className="inline-flex items-center gap-2 text-brand-gold text-sm font-medium mb-6">
              <span className="w-2 h-2 rounded-full bg-brand-gold"></span>
              Escrow-protected land sales in Nigeria
            </span>
            
            <h1 className="text-5xl md:text-6xl lg:text-[72px] font-serif text-white leading-[1.05] mb-6 tracking-tight">
              Buy land you can check. Pay only when it's yours.
            </h1>
            
            <p className="text-lg text-gray-300 mb-10 max-w-lg leading-relaxed">
              Every seller is identity-verified. Every plot is checked against the land registry. Your money sits in escrow until the title transfer is proven.
            </p>

            {/* Search Bar */}
            <div className="bg-white rounded-xl shadow-2xl max-w-2xl overflow-hidden">
              <div className="flex gap-6 px-6 pt-4 border-b border-gray-100">
                <button className="text-sm font-semibold text-brand-dark pb-3 border-b-2 border-brand-dark">Area</button>
                <button className="text-sm font-medium text-gray-400 pb-3">Coordinates</button>
                <button className="text-sm font-medium text-gray-400 pb-3">Title or survey no.</button>
              </div>
              <div className="p-3 flex items-center gap-2">
                <div className="flex-1 flex items-center px-3 gap-2">
                  <svg className="w-5 h-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <input type="text" placeholder="State, LGA or neighbourhood, e.g. Ibeju-Lekki" className="w-full outline-none text-sm text-gray-800" />
                </div>
                <Button className="h-11 px-8 bg-brand-dark hover:bg-brand-dark/90 text-white rounded-lg">Search land</Button>
              </div>
            </div>

            <div className="flex items-center gap-6 mt-6 text-sm text-gray-300">
              <span className="flex items-center gap-2">
                <span className="text-brand-gold">✓</span> NIN, BVN and CAC checks on every seller
              </span>
              <span className="flex items-center gap-2">
                <span className="text-brand-gold">✓</span> Double-sale protection
              </span>
            </div>
          </div>

          {/* Right Side: Floating Card */}
          <div className="hidden lg:flex w-1/2 justify-end items-end pb-12">
            <div className="bg-white rounded-2xl shadow-2xl p-6 w-[360px]">
              <div className="flex justify-between items-center mb-5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-green-50 text-brand-dark text-xs font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-600"></span> Registry-verified
                </span>
                <span className="text-xs text-gray-400">12 Oct 2026</span>
              </div>
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-sm"><span className="text-gray-500">Owner matches registry</span><span className="font-semibold text-brand-dark">Confirmed</span></div>
                <div className="flex justify-between text-sm"><span className="text-gray-500">Encumbrances</span><span className="font-semibold text-brand-dark">None found</span></div>
                <div className="flex justify-between text-sm"><span className="text-gray-500">Overlap with other listings</span><span className="font-semibold text-brand-dark">Clear</span></div>
              </div>
              <div className="border-t border-gray-100 pt-5 flex justify-between items-end">
                <div>
                  <h4 className="font-bold text-brand-dark">600 sqm plot, Abijo GRA</h4>
                  <p className="text-xs text-gray-500 mt-1">Certificate of Occupancy</p>
                </div>
                <span className="font-serif text-2xl font-bold text-brand-dark">₦48.5m</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="relative z-20 bg-brand-dark border-t border-white/10 text-white">
        <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div><p className="text-3xl font-serif mb-2">₦1.42bn</p><p className="text-sm text-gray-400">held in escrow today, across 38 live deals</p></div>
          <div><p className="text-3xl font-serif mb-2">1,240</p><p className="text-sm text-gray-400">registry-verified listings</p></div>
          <div><p className="text-3xl font-serif mb-2">3 days</p><p className="text-sm text-gray-400">typical registry check, booked for you</p></div>
          <div><p className="text-3xl font-serif mb-2">10 days</p><p className="text-sm text-gray-400">to a dispute decision, with one appeal</p></div>
        </div>
      </div>
    </div>
  );
}