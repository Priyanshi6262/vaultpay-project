'use client';

import { useRouter } from 'next/navigation';

export default function LoginView() {
  const router = useRouter();

  const handleAuthenticationMock = (role: 'admin' | 'client') => {
    
    document.cookie = `vaultpay-session=sys_token_9921:${role}; path=/; max-age=3600; SameSite=Strict`;
    if (role === 'admin') {
      router.push('/admin/dashboard');
    } else {
      router.push('/client/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50">
      <div className="max-w-md w-full bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
        <h2 className="text-xl font-black text-slate-900 tracking-tight mb-2">Identify Assertion Check</h2>
        <p className="text-sm text-slate-500 mb-6">Select your access provision credential profile below to continue.</p>
        
        <div className="space-y-3">
          <button 
            onClick={() => handleAuthenticationMock('admin')}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-xl transition"
          >
            Sign In As Nexus Admin
          </button>
          
          <button 
            onClick={() => handleAuthenticationMock('client')}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-3 px-4 rounded-xl transition"
          >
            Sign In As Enterprise Client
          </button>
        </div>
      </div>
    </div>
  );
}