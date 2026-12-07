'use client';

export default function SecurityPage() {
  return (
    <div className="p-8 max-w-[800px] mx-auto space-y-6">
      
      <div className="mb-8">
        <h1 className="text-3xl font-serif text-[#0B3B2E] mb-2">Security</h1>
        <p className="text-sm text-gray-500">Your account moves real money, so we ask for a second step on anything sensitive.</p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm divide-y divide-gray-100">
        <div className="p-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400">
               <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" /></svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">Password</p>
              <p className="text-xs text-gray-500">Last changed 1 Oct 2026</p>
            </div>
          </div>
          <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium hover:bg-gray-50 text-gray-700">Change</button>
        </div>

        <div className="p-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-[#F4F8F6] flex items-center justify-center text-[#0B3B2E]">
               <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <p className="text-sm font-semibold text-gray-900">Two-step verification</p>
                <span className="flex items-center gap-1 text-[10px] font-semibold text-[#0B3B2E] bg-[#F4F8F6] px-2 py-0.5 rounded">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span> On
                </span>
              </div>
              <p className="text-xs text-gray-500">Authenticator app</p>
            </div>
          </div>
          <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium hover:bg-gray-50 text-gray-700">Manage</button>
        </div>

        <div className="p-5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-lg bg-gray-50 flex items-center justify-center text-gray-400">
               <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-900">Backup codes</p>
              <p className="text-xs text-gray-500">8 of 10 unused · use one if you lose your phone</p>
            </div>
          </div>
          <button className="text-sm font-medium text-[#0B3B2E] hover:underline">View</button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <h3 className="text-lg font-serif text-gray-900 mb-6">When we ask for a code</h3>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">Every sign-in on a new device</p>
              <p className="text-xs text-gray-500 mt-0.5">Required</p>
            </div>
            <div className="w-10 h-6 bg-[#0B3B2E] rounded-full relative cursor-pointer"><div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div></div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">Offers, payments and withdrawals</p>
              <p className="text-xs text-gray-500 mt-0.5">Required</p>
            </div>
            <div className="w-10 h-6 bg-[#0B3B2E] rounded-full relative cursor-pointer"><div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div></div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-900">Every sign-in, even on trusted devices</p>
              <p className="text-xs text-gray-500 mt-0.5">Extra safe, a little slower</p>
            </div>
            <div className="w-10 h-6 bg-gray-200 rounded-full relative cursor-pointer"><div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow"></div></div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h3 className="text-lg font-serif text-gray-900">Where you're signed in</h3>
          <span className="text-xs text-gray-500">3 devices</span>
        </div>
        <div className="divide-y divide-gray-100">
          {[
            { device: 'Samsung Galaxy A54', app: 'Android app', location: 'Lagos · active now', trusted: true, current: true },
            { device: 'Chrome on Windows', app: 'Browser', location: 'Lagos · last active 24 Oct, 21:12', trusted: true },
            { device: 'Safari on MacBook', app: 'Browser', location: 'Abuja · last active 9 Oct, 11:02', trusted: false },
          ].map((item, i) => (
            <div key={i} className="p-5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded bg-gray-50 flex items-center justify-center text-gray-500 border border-gray-100">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" /></svg>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{item.device} <span className="text-gray-500 font-normal ml-1">{item.app}</span></p>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-xs text-gray-500">{item.location}</p>
                    {item.trusted && <span className="text-[10px] bg-gray-50 text-gray-600 border border-gray-200 px-1.5 py-0.5 rounded">Trusted</span>}
                    {item.current && <span className="text-[10px] bg-[#F4F8F6] text-[#0B3B2E] px-1.5 py-0.5 rounded font-medium border border-[#E6F0EB]">This device</span>}
                  </div>
                </div>
              </div>
              <button className="text-sm font-medium text-gray-500 hover:text-red-600">Sign out</button>
            </div>
          ))}
        </div>
        <div className="p-5 bg-[#FFF9F8] border-t border-gray-100 flex items-center justify-between rounded-b-xl">
          <div>
            <p className="text-sm font-semibold text-gray-900">Don't recognise one?</p>
            <p className="text-xs text-gray-500 mt-0.5">Sign out everywhere, then change your password.</p>
          </div>
          <button className="px-4 py-2 bg-white border border-red-200 text-red-600 rounded-md text-sm font-medium hover:bg-red-50">Sign out everywhere</button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h3 className="text-lg font-serif text-gray-900">Recent security activity</h3>
          <button className="text-sm font-medium text-[#0B3B2E] hover:underline">See all</button>
        </div>
        <div className="divide-y divide-gray-100">
          {[
            { date: '27 Oct, 10:14', action: 'Withdrawal confirmed with code', device: 'Android app · Lagos' },
            { date: '24 Oct, 21:12', action: 'New sign-in · code entered', device: 'Chrome, Windows · Lagos' },
            { date: '1 Oct, 18:40', action: 'Bank account GTBank ·••• 2290 added', device: 'Android app · Lagos' },
          ].map((item, i) => (
            <div key={i} className="p-4 flex items-center text-sm">
              <span className="w-32 text-gray-500">{item.date}</span>
              <span className="flex-1 text-gray-900">{item.action}</span>
              <span className="text-xs text-gray-500">{item.device}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}