'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const sidePanelData: Record<string, { title: string; bullets: string[] }> = {
  '/register': {
    title: 'One account to\nbuy, sell, or both.',
    bullets: [
      'Browse verified listings straight away. You only verify your identity before your first deposit.',
      'Sellers complete identity and business checks before listing.',
      'Two-step sign-in protects every withdrawal.'
    ]
  },
  '/check-email': {
    title: 'Nearly there.',
    bullets: [
      'Every listing is checked against the land registry before it goes live.',
      'Your money waits in an escrow account until the deal is done.',
      'Two-step sign-in protects every payment and withdrawal.'
    ]
  },
  '/email-confirmed': {
    title: 'Your email is set up\nfor deal updates.',
    bullets: [
      'Receipts for every deposit and payment come here.',
      'So do offer replies, deal deadlines and dispute notices.',
      'We never ask for your password or codes by email.'
    ]
  },
  '/login': {
    title: 'Land, with the\nrisk taken out.',
    bullets: [
      'Every listing is checked against the land registry before it goes live.',
      'Your money waits in an escrow account until the deal is done.',
      'Two-step sign-in protects every payment and withdrawal.'
    ]
  },
  '/forgot-password': {
    title: 'Back in, safely.',
    bullets: [
      'We only send reset codes to the phone and email on your account.',
      'Staff will never ask for your password or codes.',
      'Your deals and money are untouched while you reset.'
    ]
  },
  '/2fa': {
    title: 'One more lock on the door.',
    bullets: [
      'Codes come from an app on your phone, so a stolen password isn\'t enough.',
      'SMS works as a backup if you lose your phone.',
      'You\'ll also get 10 backup codes to keep somewhere safe.'
    ]
  },
  '/account-type': {
    title: 'Buy, sell, or both.',
    bullets: [
      'Buyers can browse straight away and verify before their first deposit.',
      'Sellers are verified before anything goes live.',
      'Business accounts list in the company\'s name and get paid to its bank account.'
    ]
  }
};

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  // Fallback to register if the path doesn't match
  const panel = sidePanelData[pathname] || sidePanelData['/register'];

  return (
    <div className="flex min-h-screen bg-white">
      
      {/* Left side - Imagery & Dynamic Copy */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-[#0B3B2E]">
        <Image 
          src="/images/landing-bg.jpg" 
          alt="Land background"
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-[#0B3B2E]/40 mix-blend-multiply" />
        
        <div className="relative z-10 flex flex-col justify-end p-16 text-white pb-20 w-full">
          <h1 className="text-4xl font-serif mb-8 leading-tight whitespace-pre-line">
            {panel.title}
          </h1>
          <ul className="space-y-5 text-sm text-gray-200">
            {panel.bullets.map((bullet, i) => (
              <li key={i} className="flex gap-3 items-start">
                <span className="text-white mt-0.5">✓</span> 
                <span className="leading-relaxed">{bullet}</span>
              </li>
            ))}
          </ul>
          <p className="mt-12 text-xs text-gray-400">
            Your data is handled under the Nigeria Data Protection Act.
          </p>
        </div>
      </div>

      {/* Right side - Dynamic Form Content */}
      <div className="flex w-full lg:w-1/2 flex-col relative">
        
        {/* Top Bar with Help Link */}
        <div className="absolute top-0 w-full p-8 flex justify-end z-10">
           <Link href="#" className="text-sm font-medium text-gray-500 hover:text-[#0B3B2E] transition-colors">
             Need help?
           </Link>
        </div>

        {/* Children Container */}
        <div className="flex flex-1 flex-col justify-center px-8 sm:px-16 md:px-24 py-16">
          <div className="w-full max-w-md mx-auto">
            {children}
          </div>
        </div>
        
      </div>
    </div>
  );
}