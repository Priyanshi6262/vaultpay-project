import React from 'react';
import { Spinner } from './spinner';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  isLoading?: boolean;
  children: React.ReactNode;
}

export function Button({ isLoading, children, className = '', disabled, ...props }: ButtonProps) {
  return (
    <button
      {...props}
      disabled={disabled || isLoading}
      className={`
        relative flex items-center justify-center gap-2 rounded-xl px-5 py-3 
        text-sm font-semibold text-white shadow-sm transition-all duration-150 
        disabled:pointer-events-none disabled:opacity-50 disabled:cursor-not-allowed
        ${className}
      `}
    >
      {isLoading && <Spinner />}
      <span>{children}</span>
    </button>
  );
}