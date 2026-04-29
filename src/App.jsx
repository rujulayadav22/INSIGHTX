import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import MarketChart from './components/MarketChart';
import MarketSummaryPage from './components/MarketSummaryPage'; // ✅ correct path

const AuthModal = ({ isOpen, onClose, onLogin }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" onClick={onClose}></div>
      <div className="relative w-full max-w-md bg-[#0d141d] border border-slate-800 rounded-2xl p-10 shadow-2xl animate-in zoom-in duration-300">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-blue-500 tracking-tighter mb-2">INSIGHTX</h1>
          <h2 className="text-xl font-bold text-white tracking-tight font-mono uppercase">Access Terminal</h2>
          <p className="text-slate-500 text-[10px] mt-1 font-black uppercase tracking-[0.2em]">
            Identity Verification Required
          </p>
        </div>

        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
          <input type="email" required className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white" placeholder="USER_EMAIL" />
          <input type="password" required className="w-full bg-slate-900/50 border border-slate-800 rounded-xl px-4 py-3 text-sm text-white" placeholder="ACCESS_KEY" />
          <button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-4 rounded-xl mt-4 uppercase text-xs tracking-[0.3em]">
            Authorize
          </button>
        </form>

        <button onClick={onClose} className="mt-6 w-full text-slate-600 hover:text-red-400 text-[10px] font-black uppercase tracking-widest">
          Abort Mission
        </button>
      </div>
    </div>
  );
};

const MajorIndices = () => (
  <div className="bg-[#111827] border border-gray-800 rounded-2xl p-6 h-full">
    <h3 className="text-white font-bold mb-6 uppercase text-xs tracking-widest text-slate-500">
      Major indices
    </h3>
    <div className="space-y-6">
      {["S&P 500", "Nasdaq 100", "Sensex", "FTSE 100"].map((item) => (
        <div key={item} className="text-white font-mono text-sm">
          {item}
        </div>
      ))}
    </div>
  </div>
);

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#0d141d] text-[#dce3f0]">
      <Sidebar />

      <main className="flex-1 flex flex-col">

        <header className="h-16 border-b border-slate-800/50 flex items-center justify-between px-8 bg-slate-950/50 backdrop-blur-xl sticky top-0 z-50">
          <div className="text-slate-500 text-sm">
            {isLoggedIn ? (
              <>Welcome back, <span className="text-white font-bold font-mono text-sm tracking-tight">RJ</span></>
            ) : (
              <span className="text-slate-600 italic">Guest Terminal Mode</span>
            )}
          </div>

          <div className="flex items-center gap-4">
            {isLoggedIn ? (
              <div className="flex items-center gap-4">
                <span className="material-symbols-outlined text-slate-400 cursor-pointer">
                  notifications
                </span>

                <div
                  className="h-8 w-8 bg-blue-600 rounded-full flex items-center justify-center text-xs font-bold border border-blue-400/50 cursor-pointer"
                  onClick={() => setIsLoggedIn(false)}
                >
                  RJ
                </div>
              </div>
            ) : (
              <button
                onClick={() => setShowAuthModal(true)}
                className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-1.5 rounded-lg text-[11px] font-black tracking-widest transition-all"
              >
                LOGIN
              </button>
            )}
          </div>
        </header>

        <div className="p-8 max-w-7xl mx-auto w-full">
          <Routes>
            <Route
              path="/"
              element={
                <div className="grid grid-cols-12 gap-6 items-stretch">
                  <div className="col-span-12 lg:col-span-8">
                    <MarketChart hideHeader={false} />
                  </div>
                  <div className="col-span-12 lg:col-span-4">
                    <MajorIndices />
                  </div>
                </div>
              }
            />

            <Route path="/market-summary" element={<MarketSummaryPage />} />
          </Routes>
        </div>
      </main>

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onLogin={() => {
          setIsLoggedIn(true);
          setShowAuthModal(false);
        }}
      />
    </div>
  );
}

export default App;