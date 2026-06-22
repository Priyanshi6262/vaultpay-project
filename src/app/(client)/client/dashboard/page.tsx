'use client';

import { useRouter } from 'next/navigation';

export default function ClientDashboardView() {
  const router = useRouter();

  return (
    <div className="p-10 max-w-4xl mx-auto">
      <header className="mb-8">
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">Active Financial Portfolios</h1>
        <p className="text-sm text-slate-500">Review outstanding contractual ledger entries allocated to your organization profile.</p>
      </header>

      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm flex justify-between items-center max-w-2xl">
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">Reference Node</p>
          <p className="text-lg font-bold text-slate-800 font-mono mt-1">INV-2026-901</p>
          <p className="text-2xl font-black text-slate-900 mt-2">$45,000.00</p>
        </div>
        <button 
          onClick={() => router.push('/client/invoices/INV-2026-901')}
          className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold py-3 px-5 rounded-xl transition shadow-sm"
        >
          Initialize Checkout Channel
        </button>
      </div>
    </div>
  );
}