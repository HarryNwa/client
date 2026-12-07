import { Button } from '@/components/ui/Button';

export function BuyWithProofSection() {
  return (
    <section className="py-24 bg-[#F9F9F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Card 1 */}
          <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm flex flex-col">
            <div className="h-64 bg-gray-200 relative">
               {/* Insert Image here */}
               <div className="absolute inset-0 bg-[url('/assets/land1.jpg')] bg-cover bg-center"></div>
            </div>
            <div className="p-8 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-serif text-[#0B3B2E] mb-4">Buy with proof, not promises</h3>
                <ul className="space-y-3 text-sm text-gray-600 mb-6">
                  <li className="flex gap-2"><span className="text-[#C8A96A]">✓</span> Search verified plots by area, coordinates or title number</li>
                  <li className="flex gap-2"><span className="text-[#C8A96A]">✓</span> Read the registry check report before you commit</li>
                  <li className="flex gap-2"><span className="text-[#C8A96A]">✓</span> Pay in stages into escrow, then in two stages</li>
                  <li className="flex gap-2"><span className="text-[#C8A96A]">✓</span> If it does go to dispute, get full refund in 10 days</li>
                </ul>
              </div>
              <Button className="w-fit bg-[#0B3B2E] hover:bg-[#0B3B2E]/90 text-white rounded-lg">Search land</Button>
            </div>
          </div>

          {/* Card 2 - Dark Green */}
          <div className="bg-[#0B3B2E] rounded-2xl overflow-hidden text-white shadow-sm flex flex-col">
            <div className="h-64 bg-gray-800 relative">
               <div className="absolute inset-0 bg-[url('/assets/land2.jpg')] bg-cover bg-center opacity-70"></div>
            </div>
            <div className="p-8 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-serif mb-4">Serious buyers only. Money already in escrow.</h3>
                <ul className="space-y-3 text-sm text-gray-300 mb-6">
                  <li className="flex gap-2"><span className="text-[#C8A96A]">✓</span> Get verified once, then sell with your registry documents</li>
                  <li className="flex gap-2"><span className="text-[#C8A96A]">✓</span> Only receive offers backed by real money, in escrow</li>
                  <li className="flex gap-2"><span className="text-[#C8A96A]">✓</span> A dispute is settled in 10 days</li>
                  <li className="flex gap-2"><span className="text-[#C8A96A]">✓</span> Receive funds with a 50% release on transfer, and a 48 hour window</li>
                </ul>
              </div>
              <Button className="w-fit bg-[#C8A96A] hover:bg-[#b0955b] text-[#0B3B2E] rounded-lg">Start selling</Button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}