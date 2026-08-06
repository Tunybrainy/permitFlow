import React from 'react';

export default function Pagination() {
  return (
    <div className="flex items-center justify-start gap-1 overflow-x-auto py-4 sm:justify-center">
      <button className="border border-outline-variant/20 rounded-md px-3 py-1.5 text-xs font-semibold disabled:opacity-40" disabled>
        Previous
      </button>

      <button className="border border-outline-variant/20 rounded-md px-3 py-1.5 text-xs font-semibold bg-primary text-on-primary shadow-sm">
        1
      </button>

      <button className="border border-outline-variant/20 rounded-md px-3 py-1.5 text-xs font-semibold hover:bg-white transition-colors">
        2
      </button>

      <button className="border border-outline-variant/20 rounded-md px-3 py-1.5 text-xs font-semibold hover:bg-white transition-colors">
          3
      </button>

      <span className="px-2 py-1.5 text-xs text-on-surface-variant">…</span>

      <button className="border border-outline-variant/20 rounded-md px-3 py-1.5 text-xs font-semibold hover:bg-white transition-colors">
        257
      </button>

      <button className="border border-outline-variant/20 rounded-md px-3 py-1.5 text-xs font-semibold hover:bg-white transition-colors">
        Next
      </button>
    </div>  ) };
