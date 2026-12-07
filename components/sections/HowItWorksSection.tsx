import { Button } from '@/components/ui/Button';

export function HowItWorksSection() {
  const steps = [
    { num: 1, title: "Check the plot", desc: "Search by area, coordinates or title number. Read the verification report in plain language.", status: "Minutes, free" },
    { num: 2, title: "Make an offer", desc: "Put down 2 to 10 percent. It goes into escrow, not to the seller.", status: "Same day" },
    { num: 3, title: "Seller decides", desc: "Accept, counter or decline. If they say nothing, your deposit comes back automatically.", status: "72 hours" },
    { num: 4, title: "Due diligence", desc: "Title search, survey and site visit in a shared deal room. Valid problems mean a full refund.", status: "14 days" },
    { num: 5, title: "Sign and pay stage 1", desc: "Sign the sale agreement online. The first payment goes into escrow.", status: "After due diligence" },
    { num: 6, title: "Registration", desc: "The seller registers the transfer. You pay stage 2 into escrow when it is filed.", status: "Seller completes" },
    { num: 7, title: "Land is yours", desc: "We check the signed deed, consent and receipt. Only then is the seller paid.", status: "You confirm, or 3 days" },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-[#F9F9F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-sm font-medium text-gray-500 mb-6 flex items-center gap-3">
          <span className="w-4 h-[2px] bg-[#0B3B2E]"></span> How it works
        </div>
        
        <div className="mb-16">
          <h2 className="text-4xl lg:text-[44px] font-serif text-[#0B3B2E] leading-[1.1] mb-4">
            Your money waits until<br/>the land is yours
          </h2>
          <p className="text-gray-600 max-w-2xl text-lg">
            Seven steps, and you can see where you are in every one. Nothing is paid out early, and every step has a deadline so nobody can stall you.
          </p>
        </div>

        {/* Progress Labels */}
        <div className="hidden lg:grid grid-cols-3 gap-2 mb-6">
          <div className="bg-[#EBF1EE] text-[#0B3B2E] text-sm font-medium py-2 px-4 rounded-md">In your wallet</div>
          <div className="bg-[#F8F4E6] text-[#8A6A4B] text-sm font-medium py-2 px-4 rounded-md text-center">Held in escrow for this deal, never with the seller</div>
          <div className="bg-[#DCE6E2] text-[#0B3B2E] text-sm font-medium py-2 px-4 rounded-md text-right">Paid to seller</div>
        </div>

        {/* Timeline */}
        <div className="overflow-x-auto pb-8 mb-12">
          <div className="flex min-w-[900px] relative">
            {/* The dotted line connecting them */}
            <div className="absolute top-4 left-4 right-4 h-[1px] border-t-2 border-dashed border-[#0B3B2E]/30 z-0"></div>
            
            {steps.map((item, index) => (
              <div key={index} className="flex-1 relative z-10 pr-4">
                <div className="w-8 h-8 rounded-full border-2 border-[#0B3B2E] bg-[#F9F9F8] flex items-center justify-center mb-6">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#0B3B2E]"></div>
                </div>
                <p className="text-xs font-semibold text-gray-400 mb-2">Step {item.num}</p>
                <h3 className="font-serif text-lg text-[#0B3B2E] mb-2 leading-tight">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">{item.desc}</p>
                <span className="inline-block bg-white border border-gray-200 text-[#0B3B2E] text-xs px-2 py-1 rounded">{item.status}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="bg-[#0B3B2E] rounded-xl p-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white text-sm md:text-base">
            <strong className="font-semibold">Ready to look?</strong> Browse verified plots now. You only verify your identity when you make an offer.
          </p>
          <Button className="bg-[#E4D5B3] hover:bg-[#d4c4a0] text-[#0B3B2E] font-semibold px-6 py-2 rounded-lg shrink-0">
            Search land
          </Button>
        </div>
      </div>
    </section>
  );
}