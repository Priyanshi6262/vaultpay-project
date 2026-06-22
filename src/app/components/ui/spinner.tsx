import React from 'react';

export function Spinner() {
  return (
    <div
      className="h-4 w-4 animate-spin rounded-full border-2 border-slate-300 border-t-white"
      role="status"
      aria-label="Processing request status indicator"
    >
      <span className="sr-only">Processing...</span>
    </div>
  );
}