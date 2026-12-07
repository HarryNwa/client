'use client';

export default function ProfilePage() {
  return (
    <div className="p-8 max-w-5xl mx-auto space-y-6">
      
      {/* Header */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-xl bg-[#0B3B2E] text-white flex items-center justify-center text-2xl font-serif">JA</div>
          <div>
            <h1 className="text-2xl font-serif text-gray-900">John Adeniyi</h1>
            <div className="flex gap-2 mt-1">
              <span className="text-[10px] font-semibold bg-gray-100 text-gray-600 px-2 py-0.5 rounded">Verified - Tier 3</span>
              <span className="text-[10px] font-semibold bg-[#F4F8F6] text-[#0B3B2E] px-2 py-0.5 rounded">Individual - buying and selling</span>
            </div>
            <p className="text-xs text-gray-500 mt-2">Member since 1 Oct 2026 · user ID U-5530</p>
          </div>
        </div>
        <button className="px-5 py-2 bg-[#D9B45B] hover:bg-[#c9a54b] text-[#0B3B2E] rounded-md text-sm font-medium">Raise my limits</button>
      </div>

      {/* ID Warning */}
      <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 flex gap-3 items-start">
        <svg className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
        <div>
          <p className="text-sm font-semibold text-orange-800">Your ID document expires on 14 Jan 2027</p>
          <p className="text-xs text-orange-700 mt-1">Upload your renewed passport or driver's licence before then to keep making offers. It takes about 5 minutes. <a href="#" className="underline font-medium">Update ID</a></p>
        </div>
      </div>

      {/* Verified Details (Read Only) */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h3 className="text-lg font-serif text-gray-900">Verified details</h3>
          <span className="flex items-center gap-1 text-xs text-gray-500 font-medium">🔒 Locked after verification</span>
        </div>
        <div className="p-6 space-y-4 text-sm">
          <div className="flex justify-between"><span className="text-gray-500">Full legal name</span><span className="font-medium text-gray-900">John Adeniyi 🔒</span></div>
          <div className="flex justify-between"><span className="text-gray-500">Date of birth</span><span className="font-medium text-gray-900">•••• 1991 🔒</span></div>
          <div className="flex justify-between"><span className="text-gray-500">NIN</span><span className="font-medium text-gray-900">•••••••4471 🔒</span></div>
          <div className="flex justify-between"><span className="text-gray-500">BVN</span><span className="font-medium text-gray-900">•••••••8820 🔒</span></div>
          <div className="flex justify-between"><span className="text-gray-500">ID document</span><span className="font-medium text-gray-900">International passport - expires 14 Jan 2027 🔒</span></div>
          <div className="flex justify-between"><span className="text-gray-500">Address</span><span className="font-medium text-gray-900">14 Admiralty Way, Lekki Phase 1, Lagos 🔒</span></div>
          <p className="text-xs text-gray-500 pt-4">Something wrong? <a href="#" className="underline">Contact support</a> with a document showing the correct detail. We'll re-check it.</p>
        </div>
      </div>

      {/* Contact Details (Editable) */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm">
        <div className="p-6 border-b border-gray-100">
          <h3 className="text-lg font-serif text-gray-900">Contact details</h3>
        </div>
        <div className="p-6 space-y-4 text-sm">
          <div className="flex justify-between items-center"><span className="text-gray-500">Email</span><div className="flex items-center gap-3"><span className="font-medium text-gray-900">j••••••@mail.com</span><button className="text-[#0B3B2E] text-xs font-semibold underline">Change</button></div></div>
          <div className="flex justify-between items-center"><span className="text-gray-500">Mobile</span><div className="flex items-center gap-3"><span className="font-medium text-gray-900">+234 708 ••• 2920</span><button className="text-[#0B3B2E] text-xs font-semibold underline">Change</button></div></div>
          <div className="flex justify-between items-center"><span className="text-gray-500">Preferred name</span><div className="flex items-center gap-3"><span className="font-medium text-gray-900">John</span><button className="text-[#0B3B2E] text-xs font-semibold underline">Edit</button></div></div>
        </div>
      </div>

      {/* Business Option */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-serif text-gray-900 mb-1">Selling as a business?</h3>
          <p className="text-sm text-gray-500">Add a company (CAC registered) to list land in its name. Directors and owners are verified separately.</p>
        </div>
        <button className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium hover:bg-gray-50 flex items-center gap-2 shrink-0">
          <span>+</span> Add a business
        </button>
      </div>

    </div>
  );
}