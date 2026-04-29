import React from 'react';

const StatCard = ({ label, value, change, icon }) => (
  <div className="bg-[#111827]/70 backdrop-blur-md border border-gray-800 p-5 rounded-xl hover:border-blue-500/50 transition-all">
    <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider mb-1">{label}</p>
    <div className="flex items-center gap-2">
      <h2 className="text-xl font-bold text-white font-mono">{value}</h2>
      {change && (
        <span className={`text-[10px] font-bold ${change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
          {change >= 0 ? '+' : ''}{change.toFixed(2)}%
        </span>
      )}
      {icon && <span className="material-symbols-outlined text-green-400 text-sm">{icon}</span>}
    </div>
  </div>
);

export default StatCard;