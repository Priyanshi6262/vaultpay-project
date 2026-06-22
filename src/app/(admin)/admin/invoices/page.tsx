// src/app/(admin)/admin/invoices/page.tsx
'use client';

import { useState } from 'react';

export default function AdminInvoiceCreation() {
  const [clientName, setClientName] = useState('');
  const [invoiceAmount, setInvoiceAmount] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCreateInvoice = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !invoiceAmount) {
      alert('Please fill out all operational billing fields.');
      return;
    }

    setIsSubmitting(true);
    
    try {
      // Simulate calling an API backend to save this new invoice asset
      await new Promise((resolve) => setTimeout(resolve, 1500));
      alert(`Success! Invoice of $${invoiceAmount} generated for ${clientName}.`);
      setClientName('');
      setInvoiceAmount('');
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-10 max-w-2xl mx-auto">
      <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
        <header className="mb-6">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-2 py-1 rounded">Secured Administrative Panel</span>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight mt-3">Generate New Client Invoice</h1>
          <p className="text-sm text-slate-500 mt-1">Instantiate a high-value contract billing ledger node directly into client streams.</p>
        </header>

        <form onSubmit={handleCreateInvoice} className="space-y-5">
          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Target Corporate Client</label>
            <input 
              type="text" 
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="e.g., Evelyn Croft Corporate Holdings" 
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Contract Valuation Sum ($ USD)</label>
            <input 
              type="number" 
              value={invoiceAmount}
              onChange={(e) => setInvoiceAmount(e.target.value)}
              placeholder="e.g., 45000" 
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3.5 text-sm focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3.5 px-4 rounded-xl text-sm transition-all shadow-sm active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none"
          >
            {isSubmitting ? 'Publishing Asset Node...' : 'Authorize & Broadcast Invoice'}
          </button>
        </form>
      </div>
    </div>
  );
}