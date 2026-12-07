import Link from 'next/link';
import { Button } from '@/components/ui/Button';

export function Navbar() {
  return (
    <nav className="absolute top-0 w-full z-50 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-24 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-tight">
          <svg className="w-8 h-8 text-brand-gold" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L2 22h20L12 2zm0 3.8l7.5 14.2H4.5L12 5.8z"/>
            <circle cx="12" cy="12" r="2"/>
          </svg>
          tranxactrust
        </Link>
        
        {/* Links */}
        <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-gray-200">
          <Link href="#search" className="hover:text-white transition-colors">Search land</Link>
          <Link href="#how-it-works" className="hover:text-white transition-colors">How it works</Link>
          <Link href="#security" className="hover:text-white transition-colors">Security</Link>
          <Link href="#for-sellers" className="hover:text-white transition-colors">For Sellers</Link>
          <Link href="#fees" className="hover:text-white transition-colors">Fees</Link>
        </div>

        {/* CTA - Fixed to navigate to the register page */}
        <Link href="/register">
          <Button className="bg-transparent border border-white/30 text-white hover:bg-white/10 rounded-full px-6">
            Get started
          </Button>
        </Link>
      </div>
    </nav>
  );
}