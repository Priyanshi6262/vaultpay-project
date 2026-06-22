import React from 'react';

interface MetricCardProps {
  label: string;
  value: string;
  subtext: string;
}

export function MetricCard({ label, value, subtext }: MetricCardProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">{label}</p>
      <p className="text-3xl font-black text-slate-900">{value}</p>
      <p className="text-xs text-slate-500 mt-2">{subtext}</p>
    </div>
  );
}