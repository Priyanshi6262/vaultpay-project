import React from 'react';
import { MetricCard } from '@/src/app/components/ui/admin/metric-card';

export default function AdminDashboardView() {
  const activeMasterLedger = [
    { id: "INV-2026-901", client: "Evelyn Croft Holdings", value: "$45,000.00", allocation: "Awaiting Clearance" },
    { id: "INV-2026-902", client: "Apex Logistics International", value: "$25,000.00", allocation: "Settled Balance" },
    { id: "INV-2026-903", client: "Vanguard Tech System", value: "$50,000.00", allocation: "Settled Balance" }
  ];

  return (
    <div className="p-10 max-w-5xl mx-auto">
      <header className="mb-8">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Master Ledger Repository</h1>
        <p className="text-sm text-slate-500 mt-1">Global Accounts Receivable control pipeline tracking data records.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <MetricCard label="Aggregated Pipeline Value" value="$120,000.00" subtext="Calculated from active master records" />
        <MetricCard label="A/R Target Latency Duration" value="45 Days" subtext="Average delay matching manual systems" />
        <MetricCard label="Active Entity Channels" value="3 Validated" subtext="Enterprise accounts with active nodes" />
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-400 uppercase tracking-wider">
              <th className="p-4 pl-6">Reference ID</th>
              <th className="p-4">Enterprise Client Partner</th>
              <th className="p-4">Valuation Matrix</th>
              <th className="p-4 pr-6">System Allocation</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-sm text-slate-600">
            {activeMasterLedger.map((row) => (
              <tr key={row.id} className="hover:bg-slate-50/40 transition-colors">
                <td className="p-4 pl-6 font-mono font-bold text-blue-600">{row.id}</td>
                <td className="p-4 font-semibold text-slate-900">{row.client}</td>
                <td className="p-4 font-mono">{row.value}</td>
                <td className="p-4 pr-6">
                  <span className={`inline-block text-xs font-bold px-2.5 py-1 rounded-lg ${
                    row.allocation === 'Settled Balance' ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 'bg-amber-50 text-amber-700 border border-amber-100'
                  }`}>
                    {row.allocation}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}