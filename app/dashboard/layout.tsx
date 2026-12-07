'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mode, setMode] = useState<'buying' | 'selling'>('buying');

  // Check if we are on a settings page that needs the secondary sidebar
  const isSettingsPage = 
    pathname.startsWith('/dashboard/profile') || 
    pathname.startsWith('/dashboard/security') || 
    pathname.startsWith('/dashboard/notifications') ||
    pathname.startsWith('/dashboard/bank-accounts') ||
    pathname.startsWith('/dashboard/documents') ||
    pathname.startsWith('/dashboard/help');

  // Secondary Sidebar Items
  const settingsNavItems = [
    { name: 'Profile', href: '/dashboard/profile', icon: 'user' },
    { name: 'Security', href: '/dashboard/security', icon: 'lock' },
    { name: 'Notifications', href: '/dashboard/notifications', icon: 'bell', badge: 3 },
    { name: 'Bank accounts', href: '/dashboard/bank-accounts', icon: 'bank' },
    { name: 'Documents and records', href: '/dashboard/documents', icon: 'file' },
    { name: 'Help and support', href: '/dashboard/help', icon: 'help' },
  ];

  return (
    <div className="flex h-screen bg-[#F9F9F8] font-sans text-gray-900 overflow-hidden">
      
      {/* 1. MAIN SIDEBAR */}
      <aside className="w-[250px] bg-white border-r border-gray-200 flex-col shrink-0 hidden lg:flex h-full">
        
        {/* Logo */}
        <div className="h-[72px] flex items-center px-6 border-b border-gray-100">
          <Link href="/" className="flex items-center gap-2 font-bold tracking-tight text-[#0B3B2E]">
             <div className="w-6 h-6 bg-[#0B3B2E] rounded flex items-center justify-center text-white text-xs">T</div>
             tranxactrust
          </Link>
        </div>

        {/* Buying/Selling Toggle */}
        <div className="px-4 py-4 border-b border-gray-100">
          <div className="flex bg-gray-100 p-1 rounded-md">
            <button onClick={() => setMode('buying')} className={`flex-1 text-xs font-medium py-1.5 rounded-sm transition-colors ${mode === 'buying' ? 'bg-white shadow-sm text-[#0B3B2E] border border-gray-200' : 'text-gray-500 hover:text-gray-700'}`}>Buying</button>
            <button onClick={() => setMode('selling')} className={`flex-1 text-xs font-medium py-1.5 rounded-sm transition-colors ${mode === 'selling' ? 'bg-white shadow-sm text-[#0B3B2E] border border-gray-200' : 'text-gray-500 hover:text-gray-700'}`}>Selling</button>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-6">
          
          {/* Overview */}
          <div>
            <ul className="space-y-0.5">
              <li>
                <Link href="/dashboard" className={`flex items-center justify-between px-2 py-2 rounded-md text-sm transition-colors ${pathname === '/dashboard' ? 'bg-[#F4F8F6] font-medium text-[#0B3B2E]' : 'text-gray-600 hover:bg-gray-50'}`}>
                  <div className="flex items-center gap-3">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                    Overview
                  </div>
                </Link>
              </li>
            </ul>
          </div>

          {/* FIND LAND */}
          <div>
            <p className="text-[10px] font-bold text-gray-400 mb-2 px-2 tracking-wider">FIND LAND</p>
            <ul className="space-y-0.5">
              <li>
                <Link href="/dashboard/search" className={`flex items-center justify-between px-2 py-2 rounded-md text-sm transition-colors ${pathname.includes('/search') ? 'bg-[#F4F8F6] font-medium text-[#0B3B2E]' : 'text-gray-600 hover:bg-gray-50'}`}>
                  <div className="flex items-center gap-3">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    Search land
                  </div>
                </Link>
              </li>
              <li>
                <Link href="/dashboard/saved" className={`flex items-center justify-between px-2 py-2 rounded-md text-sm transition-colors ${pathname.includes('/saved') ? 'bg-[#F4F8F6] font-medium text-[#0B3B2E]' : 'text-gray-600 hover:bg-gray-50'}`}>
                  <div className="flex items-center gap-3">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" /></svg>
                    Saved and compare
                  </div>
                </Link>
              </li>
            </ul>
          </div>

          {/* MY PURCHASES */}
          <div>
            <p className="text-[10px] font-bold text-gray-400 mb-2 px-2 tracking-wider">MY PURCHASES</p>
            <ul className="space-y-0.5">
              <li>
                <Link href="/dashboard/offers" className={`flex items-center justify-between px-2 py-2 rounded-md text-sm transition-colors ${pathname.includes('/offers') ? 'bg-[#F4F8F6] font-medium text-[#0B3B2E]' : 'text-gray-600 hover:bg-gray-50'}`}>
                  <div className="flex items-center gap-3">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
                    Offers
                  </div>
                  <span className="bg-gray-100 text-gray-600 text-[10px] font-bold px-1.5 py-0.5 rounded-full">1</span>
                </Link>
              </li>
              <li>
                <Link href="/dashboard/deals" className={`flex items-center justify-between px-2 py-2 rounded-md text-sm transition-colors ${pathname.includes('/deals') ? 'bg-[#F4F8F6] font-medium text-[#0B3B2E]' : 'text-gray-600 hover:bg-gray-50'}`}>
                  <div className="flex items-center gap-3">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    Deals
                  </div>
                  <span className="bg-gray-100 text-gray-600 text-[10px] font-bold px-1.5 py-0.5 rounded-full">1</span>
                </Link>
              </li>
              <li>
                <Link href="/dashboard/disputes" className={`flex items-center justify-between px-2 py-2 rounded-md text-sm transition-colors ${pathname.includes('/disputes') ? 'bg-[#F4F8F6] font-medium text-[#0B3B2E]' : 'text-gray-600 hover:bg-gray-50'}`}>
                  <div className="flex items-center gap-3">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                    Disputes
                  </div>
                </Link>
              </li>
            </ul>
          </div>

          {/* MONEY */}
          <div>
            <p className="text-[10px] font-bold text-gray-400 mb-2 px-2 tracking-wider">MONEY</p>
            <ul className="space-y-0.5">
              <li>
                <Link href="/dashboard/wallet" className={`flex items-center justify-between px-2 py-2 rounded-md text-sm transition-colors ${pathname.includes('/wallet') ? 'bg-[#F4F8F6] font-medium text-[#0B3B2E]' : 'text-gray-600 hover:bg-gray-50'}`}>
                  <div className="flex items-center gap-3">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
                    Wallet
                  </div>
                </Link>
              </li>
            </ul>
          </div>

          {/* ACCOUNT - Bottom Section */}
          <div>
            <p className="text-[10px] font-bold text-gray-400 mb-2 px-2 tracking-wider">ACCOUNT</p>
            <ul className="space-y-0.5">
              <li>
                <Link href="/dashboard/verification" className={`flex items-center justify-between px-2 py-2 rounded-md text-sm transition-colors ${pathname.includes('/verification') ? 'bg-[#F4F8F6] font-medium text-[#0B3B2E]' : 'text-gray-600 hover:bg-gray-50'}`}>
                  <div className="flex items-center gap-3">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    Verification
                  </div>
                </Link>
              </li>
              <li>
                <Link href="/dashboard/notifications" className={`flex items-center justify-between px-2 py-2 rounded-md text-sm transition-colors ${pathname.includes('/notifications') ? 'bg-[#F4F8F6] font-medium text-[#0B3B2E]' : 'text-gray-600 hover:bg-gray-50'}`}>
                  <div className="flex items-center gap-3">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
                    Notifications
                  </div>
                  <span className="bg-[#E86F38] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">3</span>
                </Link>
              </li>
              <li>
                <Link href="/dashboard/profile" className={`flex items-center justify-between px-2 py-2 rounded-md text-sm transition-colors ${pathname.includes('/profile') ? 'bg-[#F4F8F6] font-medium text-[#0B3B2E]' : 'text-gray-600 hover:bg-gray-50'}`}>
                  <div className="flex items-center gap-3">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    Profile and settings
                  </div>
                </Link>
              </li>
              <li>
                <Link href="/dashboard/help" className={`flex items-center justify-between px-2 py-2 rounded-md text-sm transition-colors ${pathname.includes('/help') ? 'bg-[#F4F8F6] font-medium text-[#0B3B2E]' : 'text-gray-600 hover:bg-gray-50'}`}>
                  <div className="flex items-center gap-3">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                    Help
                  </div>
                </Link>
              </li>
            </ul>
          </div>

        </nav>

        {/* Footer Profile */}
        <div className="p-4 border-t border-gray-200 bg-white">
          <div className="bg-[#F4F4F2] rounded-lg p-3 mb-4">
            <p className="text-xs font-bold text-[#0B3B2E] mb-1">Verified - Tier 2</p>
            <p className="text-[10px] text-gray-500 mb-2">Offers up to N50m</p>
            <div className="w-full bg-gray-200 rounded-full h-1 mb-1">
              <div className="bg-[#0B3B2E] h-1 rounded-full w-[20%]"></div>
            </div>
            <p className="text-[10px] text-gray-500">N2.35m of N50m in use</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-[#0B3B2E] text-white flex items-center justify-center text-xs font-bold">TA</div>
            <div>
              <p className="text-sm font-semibold text-gray-900 leading-tight">Toluwani Adebayo</p>
              <p className="text-[10px] text-gray-500">Buyer account</p>
            </div>
          </div>
        </div>
      </aside>

      {/* 2. SUB-SIDEBAR (Settings) */}
      {isSettingsPage && (
        <aside className="w-[240px] bg-white border-r border-gray-200 flex-col shrink-0 hidden lg:flex h-full">
          <div className="h-[72px] flex items-center px-6 border-b border-gray-100">
             <p className="text-[10px] font-bold text-gray-400 tracking-wider">ACCOUNT</p>
          </div>
          <nav className="flex-1 overflow-y-auto px-4 py-6">
            <ul className="space-y-1">
              {settingsNavItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.name}>
                    <Link 
                      href={item.href} 
                      className={`flex items-center justify-between px-3 py-2.5 rounded-md text-sm transition-colors ${
                        isActive ? 'bg-[#F4F8F6] font-medium text-[#0B3B2E]' : 'text-gray-600 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        {/* Keep icons for each item if needed */}
                        {item.name}
                      </div>
                      {item.badge && (
                        <span className="bg-[#E86F38] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
              <li className="pt-6 mt-6 border-t border-gray-100">
                <Link href="/login" className="flex items-center gap-2 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-md transition-colors">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                  Sign out
                </Link>
              </li>
            </ul>
          </nav>
        </aside>
      )}

      {/* 3. MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col min-w-0 pb-16 lg:pb-0">
        
        {/* Top Navbar */}
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-6 shrink-0">
           <div className="flex-1 max-w-[400px] relative hidden md:block">
             <svg className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
             <input type="text" placeholder="Search land, title numbers, deals" className="w-full bg-[#F9F9F8] border border-gray-200 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-[#0B3B2E]" />
             <div className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-gray-400 border border-gray-200 rounded px-1">/</div>
           </div>
           
           <div className="flex items-center gap-3 ml-auto">
             <div className="flex items-center gap-1.5 bg-white border border-gray-200 px-3 py-1.5 rounded-lg">
               <span className="text-xs text-gray-500">₦</span>
               <span className="text-sm font-semibold">6,325,000</span>
             </div>
             <button className="w-9 h-9 flex items-center justify-center rounded-full border border-gray-200 text-gray-500 hover:bg-gray-50 relative bg-white">
               <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
               <span className="absolute top-2 right-2.5 w-2 h-2 bg-[#E86F38] rounded-full border border-white"></span>
             </button>
             <div className="w-8 h-8 rounded bg-[#0B3B2E] text-white flex items-center justify-center text-xs font-bold cursor-pointer ml-1">TA</div>
           </div>
        </header>

        <main className="flex-1 overflow-y-auto bg-[#F9F9F8]">
          {children}
        </main>
      </div>
    </div>
  );
}