import React from 'react';

interface StatusBannerProps {
  reference: string;
  amount: string;
}

export function StatusBanner({ reference, amount }: StatusBannerProps) {
  return (
    <div className="bg-slate-900 rounded-2xl p-6 text-white flex justify-between items-center shadow-sm">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-slate-400">Selected Ledger Node</p>
        <p className="font-mono text-sm font-bold text-emerald-400 mt-1">{reference}</p>
      </div>
      <div className="text-right">
        <p className="text-xs uppercase font-bold text-slate-400">Outstanding Valuation</p>
        <p className="text-xl font-black text-white">{amount}</p>
      </div>
    </div>
  );
}