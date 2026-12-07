export function Footer() {
  return (
    <footer className="bg-[#092E24] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 text-xl font-bold tracking-tight mb-6">
              <svg className="w-8 h-8 text-[#C8A96A]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2L2 22h20L12 2zm0 3.8l7.5 14.2H4.5L12 5.8z"/>
                <circle cx="12" cy="12" r="2"/>
              </svg>
              tranxactrust
            </div>
            <p className="text-sm text-gray-400 mb-6">Verified land. Protected payments.<br/>Registry-verified land plots.</p>
            <div className="flex gap-4 text-gray-400">
              <a href="#" className="hover:text-white transition-colors">X</a>
              <a href="#" className="hover:text-white transition-colors">in</a>
              <a href="#" className="hover:text-white transition-colors">IG</a>
            </div>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-[#C8A96A] mb-6 uppercase tracking-wider">Product</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">How it works</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Listings</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#C8A96A] mb-6 uppercase tracking-wider">Company</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">About</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-[#C8A96A] mb-6 uppercase tracking-wider">Legal</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Dispute Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© 2025 Tranxactrust. All rights reserved.</p>
          <div className="flex gap-6">
            <span>Safety</span>
            <span>Security</span>
            <span>Trust</span>
          </div>
        </div>
      </div>
    </footer>
  );
}