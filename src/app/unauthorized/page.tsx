'use client';

import { useRouter } from 'next/navigation';

export default function UnauthorizedView() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-slate-50">
      <div className="max-w-sm">
        <div className="w-14 h-14 bg-red-50 border border-red-200 text-red-600 flex items-center justify-center rounded-xl mx-auto mb-4 font-mono font-bold text-lg">
          403
        </div>
        <h1 className="text-xl font-black text-slate-900 mb-2">Route Barrier Activated</h1>
        <p className="text-sm text-slate-500 mb-6">
          Your active token does not possess authorization properties matching this route context. Incident logged.
        </p>
        <button 
          onClick={() => {
            document.cookie = 'vaultpay-session=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
            router.push('/login');
          }}
          className="bg-slate-900 hover:bg-slate-800 text-white font-medium text-sm py-2.5 px-4 rounded-xl transition"
        >
          Reset Session Terminal
        </button>
      </div>
    </div>
  );
}