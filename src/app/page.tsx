'use client';

import { useRouter } from 'next/navigation';

export default function PublicLanding() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden">
      
      <div className="absolute top-[-20%] left-[-20%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-20%] w-[600px] h-[600px] bg-emerald-500/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-md w-full bg-slate-900/40 backdrop-blur-3xl border border-slate-800/80 rounded-3xl p-8 shadow-2xl relative z-10 text-center">
        
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-gradient-to-tr from-blue-600 to-emerald-500 text-white rounded-2xl flex items-center justify-center font-black tracking-tighter text-3xl shadow-xl shadow-blue-500/20 ring-1 ring-white/10">
            VP
          </div>
        </div>

        
        <h1 className="text-3xl font-black tracking-tight text-white mb-2 bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
          VaultPay System Node
        </h1>
        <p className="text-sm text-slate-400 mb-8 px-4 leading-relaxed">
          Secure financial interface engine for enterprise resource clearing and automated ledger routing.
        </p>
        
        
        <button
          onClick={() => router.push('/login')}
          className="w-full bg-white hover:bg-slate-100 text-slate-950 font-bold py-4 px-4 rounded-xl transition-all duration-200 shadow-lg hover:shadow-xl active:scale-[0.99] flex items-center justify-center gap-2 text-sm"
        >
          Access Terminal Environment
        </button>
      </div>
    </div>
  );
}