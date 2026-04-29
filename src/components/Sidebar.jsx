import React from 'react';

const Sidebar = ({ activePage, setActivePage }) => {
  return (
    <aside className="w-64 h-screen bg-[#0b0e14] border-r border-slate-800 flex flex-col py-8 sticky top-0">
      
      <div className="px-8 mb-12">
        <h1 className="text-white text-2xl font-black tracking-tighter">
          INSIGHTX
        </h1>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        <p className="px-4 text-[10px] font-black text-slate-600 uppercase tracking-[0.2em] mb-4">
          Menu
        </p>

        <div 
          onClick={() => setActivePage('dashboard')}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all ${
            activePage === 'dashboard' 
            ? "bg-blue-600/10 text-blue-400 border-r-2 border-blue-500 font-bold" 
            : "text-slate-500 hover:bg-slate-800/40 hover:text-slate-300"
          }`}
        >
          <span className="text-sm">Project</span>
        </div>

        <div 
          onClick={() => setActivePage('copilot')}
          className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all ${
            activePage === 'copilot' 
            ? "bg-indigo-600/10 text-indigo-400 border-r-2 border-indigo-500 font-bold" 
            : "text-slate-500 hover:bg-slate-800/40 hover:text-slate-300"
          }`}
        >
          <span className="text-sm">Copilot</span>
        </div>
      </nav>

      <div className="px-4 pt-4 border-t border-slate-800/50">
        <div className="flex items-center gap-3 px-4 py-2 text-slate-600 hover:text-white cursor-pointer transition-colors">
          <span className="material-symbols-outlined text-lg">settings</span>
          <span className="text-sm font-medium">Settings</span>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;