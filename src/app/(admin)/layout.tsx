import React from 'react';

export default function AdminShellLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex">
      <aside className="w-64 bg-slate-900 border-r border-slate-800 text-slate-400 p-6 flex flex-col justify-between">
        <div className="space-y-8">
          <div>
            <p className="text-white font-black text-xl tracking-tight">VaultPay Core</p>
            <p className="text-[10px] text-blue-400 font-bold uppercase tracking-widest mt-1">Management Hub</p>
          </div>
          <nav className="space-y-1">
            <span className="block px-3 py-2 rounded-xl bg-slate-800 text-white text-sm font-semibold cursor-pointer">Ledger Registry</span>
            <span className="block px-3 py-2 rounded-xl text-slate-500 hover:text-slate-300 text-sm font-medium cursor-not-allowed">Contract Builder</span>
          </nav>
        </div>
        <div className="pt-4 border-t border-slate-800">
          <p className="text-xs font-mono text-slate-600">Operator: AD_MGR_01</p>
        </div>
      </aside>
      <main className="flex-1 bg-slate-50 overflow-y-auto">{children}</main>
    </div>
  );
}