import Image from 'next/image';
import { Button } from '@/components/ui/Button';

export function CtaSection() {
  return (
    <section className="pb-24 pt-24 bg-[#d7e0de]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* The CTA Card */}
        <div className="relative rounded-3xl overflow-hidden min-h-[400px] flex items-center">
          
          {/* Background Image - Spans the whole card */}
          <div className="absolute inset-0 z-0">
             <Image 
               src="/assets/cta-image.jpg" 
               alt="Aerial land" 
               fill 
               className="object-cover object-right" 
             />
             {/* Gradient Overlay - Dark on left, transparent on right */}
             <div className="absolute inset-0 bg-gradient-to-r from-[#0B3B2E] via-[#0B3B2E]/90 to-transparent w-full md:w-3/4"></div>
          </div>

          {/* Left Content */}
          <div className="relative z-10 p-10 md:p-16 w-full md:w-1/2 text-white">
            <h2 className="text-4xl lg:text-[52px] font-serif leading-[1.05] mb-6">
              Find a plot you can actually check
            </h2>
            <p className="text-[17px] text-gray-200 mb-8 max-w-sm">
              Create an account in two minutes. You only need your identity and a search.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button className="bg-[#C8A96A] hover:bg-[#b0955b] text-[#0B3B2E] font-semibold px-8 py-6 rounded-xl">Get started</Button>
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 px-8 py-6 rounded-xl">Search land</Button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}