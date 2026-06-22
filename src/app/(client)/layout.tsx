import React from 'react';

export default function ClientShellLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center">
        <span className="font-black tracking-tight text-slate-900">VaultPay Gateway Client Dashboard</span>
        <span className="text-xs bg-slate-100 border border-slate-200 font-mono font-semibold px-2.5 py-1 rounded-md text-slate-500">Node Connectivity: Verified</span>
      </header>
      <div className="flex-1 bg-slate-50">{children}</div>
    </div>
  );
}