import { HeroSection } from '@/components/sections/HeroSection';
import { ProblemSection } from '@/components/sections/ProblemSection';
import { HowItWorksSection } from '@/components/sections/HowItWorksSection';
import { DealRoomSection } from '@/components/sections/DealRoomSection';
import { EscrowSection } from '@/components/sections/EscrowSection';
import { SecuritySection } from '@/components/sections/SecuritySection';
import { PlainLanguageSection } from '@/components/sections/PlainLanguageSection';
import { BringYourOwnPeopleSection } from '@/components/sections/BringYourOwnPeopleSection';
import { BuyWithProofSection } from '@/components/sections/BuyWithProofSection';
import { RecentlyVerifiedSection } from '@/components/sections/RecentlyVerifiedSection';
import { FeesSection } from '@/components/sections/FeesSection';
import { FaqSection } from '@/components/sections/FaqSection';
import { HonestySection } from '@/components/sections/HonestySection'; // <-- Added
import { CtaSection } from '@/components/sections/CtaSection';
import { Footer } from '@/components/layout/Footer';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <ProblemSection />
      <HowItWorksSection />
      <DealRoomSection />
      <EscrowSection />
      <SecuritySection />
      <PlainLanguageSection />
      <BringYourOwnPeopleSection />
      <BuyWithProofSection />
      <RecentlyVerifiedSection />
      <FeesSection />
      <FaqSection />
      <HonestySection /> {/* <-- Added */}
      <CtaSection />
      <Footer />
    </main>
  );
}