import React from 'react';

export default function Header() {
  return (
    <div className="mb-8 flex flex-col gap-5 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        <h3 className="mb-1 text-2xl text-on-surface sm:text-3xl">
          
        </h3>
        <p className="text-on-surface-variant max-w-xl">
        </p>
      </div>

      <button className="flex w-full shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 font-semibold text-on-primary shadow-lg shadow-primary/10 transition-all hover:shadow-primary/20 active:scale-95 sm:w-auto">
        <span className="material-symbols-outlined text-xl">person_add</span>
       
      </button>
    </div>
  );
}
