
'use client';

import React, { useState } from 'react';
import { Button } from '@/src/app/components/ui/button';
import { StatusBanner } from '@/src/app/components/ui/client/status-banner';

interface InvoiceDetailViewProps {
  params: Promise<{ id: string }>;
}

export default function InvoiceDetailView({ params }: InvoiceDetailViewProps) {
  
  const unwrappedParams = React.use(params);
  const invoiceId = unwrappedParams.id;

  const [paymentExecutionState, setPaymentExecutionState] = useState(false);
  const [downloadExecutionState, setDownloadExecutionState] = useState(false);

  const triggerSecureCheckout = async () => {
    
    setPaymentExecutionState(true);
    try {
      const configurationOptions = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ targetLedgerId: invoiceId, amountValuation: 45000 }),
      };
      
      const communicationResponse = await fetch('/api/checkout', configurationOptions);
      const outputData = await communicationResponse.json();
      
      alert(`Stripe Verification Pipeline Event: ${outputData.message}. Secure Capture Success Code: ${outputData.transactionToken}`);
    } catch (faultSummary) {
      console.error(faultSummary);
      setPaymentExecutionState(false);
    }
  };

  const triggerSecureReceiptFetch = async () => {
    setDownloadExecutionState(true);
    try {
      const executionStream = await fetch(`/api/pdf?targetLedgerId=${invoiceId}`);
      const processBlob = await executionStream.blob();
      
      const fileTargetUrl = window.URL.createObjectURL(processBlob);
      const virtualAnchorNode = document.createElement('a');
      virtualAnchorNode.href = fileTargetUrl;
      virtualAnchorNode.setAttribute('download', `Receipt_${invoiceId}.pdf`);
      document.body.appendChild(virtualAnchorNode);
      virtualAnchorNode.click();
      virtualAnchorNode.remove();
    } catch (faultSummary) {
      console.error(faultSummary);
    } finally {
      setDownloadExecutionState(false);
    }
  };

  return (
    <div className="py-12 px-4 max-w-2xl mx-auto">
      <div className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden">
        <StatusBanner reference={invoiceId} amount="$45,000.00" />

        <div className="p-8">
          <div className="mb-8 grid grid-cols-2 gap-4 bg-slate-50 p-5 rounded-2xl border border-slate-100">
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Debtor Target</p>
              <p className="text-sm font-bold text-slate-800 mt-1">Evelyn Croft Holdings</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Creditor Origin</p>
              <p className="text-sm font-bold text-slate-800 mt-1">Nexus Corporate Services</p>
            </div>
          </div>

          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Itemized Allocations</p>
          <div className="border border-slate-100 rounded-xl overflow-hidden mb-8">
            <div className="p-4 flex justify-between text-sm bg-slate-50/50 border-b border-slate-100">
              <span className="text-slate-600 font-medium">B2B Financial Core Strategy Consultancy Consultancy Contract</span>
              <span className="font-mono font-bold">$45,000.00</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              isLoading={paymentExecutionState}
              onClick={triggerSecureCheckout}
              className="flex-1 bg-emerald-600 hover:bg-emerald-700 font-bold"
            >
              Pay Invoice Instantly
            </Button>
            
            <button
              disabled={downloadExecutionState}
              onClick={triggerSecureReceiptFetch}
              className="px-5 py-3 rounded-xl border border-slate-200 text-slate-700 text-sm font-semibold hover:bg-slate-50 transition disabled:opacity-40"
            >
              {downloadExecutionState ? 'Streaming receipt buffer...' : 'Download PDF Receipt'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}