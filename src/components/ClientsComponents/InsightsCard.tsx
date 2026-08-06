import React from 'react';

export default function InsightsCard() {
  return (
    <div className="bg-primary-container p-6 rounded-xl relative overflow-hidden flex flex-col justify-between group">
      {/* Decorative the pattern */}
      <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:bg-white/20 transition-all duration-700" />

      <span className="px-2 py-0.5 bg-white/20 text-white rounded text-[10px] font-bold uppercase tracking-wider mb-4 inline-block">
        Insights
      </span>

      <h5 className="text-xl font-bold text-white leading-snug mb-3">
        Optimize client retention with AI alertsibela
      </h5>
      <p className="text-on-primary-container text-sm font-medium opacity-80 leading-relaxed">
        Our new risk engine identifies accounts with stagnant projects before they churn.
      </p>

      <button className="mt-8 py-2.5 bg-white text-primary rounded-lg font-bold text-sm shadow-xl hover:bg-slate-50 active:scale-95 transition-all">
        Enable Enterprise AI
      </button>
    </div>
  );
}