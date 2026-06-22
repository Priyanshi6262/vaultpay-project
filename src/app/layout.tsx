import React from 'react';
import './globals.css';

export const metadata = {
  title: 'VaultPay Financial Core',
  description: 'B2B Secure Enterprise Billing Portal',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}