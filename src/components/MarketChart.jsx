import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ChevronRight, X, Maximize2 } from "lucide-react";

const MarketChart = ({ hideHeader = false }) => {
  const [niftyData, setNiftyData] = useState(null);
  const [expandedBox, setExpandedBox] = useState(null); 
  const navigate = useNavigate();
  
  const chartRef = useRef(null);
  const cryptoRef = useRef(null);
  const usdRef = useRef(null);
  const yieldRef = useRef(null);
  const newsRef = useRef(null);
  const scrollRef = useRef(null);

  const majorIndices = [
    { name: "Sensex", code: "SENSEX", color: "bg-blue-600", val: "50" },
    { name: "S&P 500", code: "SPX", color: "bg-red-600", val: "500" },
    { name: "Nasdaq 100", code: "NDX", color: "bg-cyan-600", val: "100" },
    { name: "Japan 225", code: "NI225", color: "bg-blue-900", val: "225" },
    { name: "FTSE 100", code: "UKX", color: "bg-indigo-800", val: "100" },
  ];

  const usStocks = [
    { name: "AAPL", price: 280.14, change: 3.24 },
    { name: "AMD", price: 360.54, change: 1.71 },
    { name: "AMZN", price: 268.26, change: 1.21 },
    { name: "GOOG", price: 383.22, change: 0.34 },
    { name: "TSLA", price: 175.22, change: -1.20 },
    { name: "MSFT", price: 420.55, change: 0.85 },
  ];

  const scroll = (dir) => {
    if (!scrollRef.current) return;
    scrollRef.current.scrollBy({
      left: dir === "left" ? -300 : 300,
      behavior: "smooth",
    });
  };

  const toggleExpand = (boxId) => {
    if (expandedBox === boxId) {
      setExpandedBox(null);
    } else {
      setExpandedBox(boxId);
    }
  };

  const fetchNseData = async () => {
    try {
      const proxy = "https://cors-anywhere.herokuapp.com/";
      const url = "https://www.nseindia.com/api/equity-stockIndices?index=NIFTY%2050";
      const response = await axios.get(proxy + url, {
        headers: { 'User-Agent': 'Mozilla/5.0', 'Accept': '*/*' }
      });
      if (response.data && response.data.metadata) {
        setNiftyData(response.data.metadata);
      }
    } catch (err) {
      console.error("NSE Fetch Error:", err);
    }
  };

  useEffect(() => {
    fetchNseData();
    const interval = setInterval(fetchNseData, 30000);  
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!chartRef.current) return;
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/tv.js";
    script.async = true;
    script.onload = () => {
      if (window.TradingView) {
        new window.TradingView.widget({
          container_id: chartRef.current.id,
          symbol: "NSE:NIFTY",
          interval: "5",
          theme: "dark",
          style: "3", 
          locale: "en",
          toolbar_bg: "#111827",
          enable_publishing: false,
          hide_top_toolbar: true,
          hide_legend: true,
          save_image: false,
          autosize: true,
          backgroundColor: "rgba(17, 24, 39, 1)",
          gridColor: "rgba(42, 46, 57, 0.1)",
        });
      }
    };
    chartRef.current.innerHTML = "";
    chartRef.current.appendChild(script);
  }, []);

  useEffect(() => {
    const createWidget = (ref, symbol, height) => {
      if (!ref.current) return;
      ref.current.innerHTML = "";
      const script = document.createElement("script");
      script.src = "https://s3.tradingview.com/external-embedding/embed-widget-mini-symbol-overview.js";
      script.async = true;
      script.innerHTML = JSON.stringify({
        symbol: symbol,
        width: "100%",
        height: height, 
        locale: "en",
        dateRange: "1M",
        colorTheme: "dark",
        isTransparent: true,
        autosize: true,
      });
      ref.current.appendChild(script);
    };

    const cryptoHeight = expandedBox === 'crypto' ? "500" : "280";
    const usdHeight = expandedBox === 'usd' ? "500" : "280";
    const yieldHeight = expandedBox === 'yield' ? "500" : "280";

    createWidget(cryptoRef, "CRYPTOCAP:TOTAL", cryptoHeight);
    createWidget(usdRef, "FX_IDC:USDINR", usdHeight);
    createWidget(yieldRef, "TVC:IN10Y", yieldHeight);
  }, [expandedBox]); 

  useEffect(() => {
    if (!newsRef.current) return;
    newsRef.current.innerHTML = "";
    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-timeline.js";
    script.async = true;
    script.innerHTML = JSON.stringify({
      feedMode: "all_symbols",
      colorTheme: "dark",
      isTransparent: true,
      displayMode: "regular",
      width: "100%",
      height: "500",
      locale: "en",
    });
    newsRef.current.appendChild(script);
  }, []);

  return (
    <div className="w-full flex flex-col gap-8 pb-20">
      {/* Remove white scrollbar */}
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>

      {!hideHeader && (
        <button 
          onClick={() => navigate('/market-summary')}
          className="flex items-center gap-1 text-white hover:text-blue-400 transition-all group w-fit"
        >
          <h2 className="text-2xl font-bold tracking-tight flex items-center gap-1">
            Market summary <ChevronRight size={24} />
          </h2>
        </button>
      )}

      {!expandedBox && (
        <div className="flex flex-col lg:flex-row gap-6 w-full transition-all duration-500 animate-in fade-in">
          <div className="flex-[2.5] bg-[#111827] border border-slate-800 rounded-[2rem] p-8 shadow-xl">
            <div className="flex items-center gap-5 mb-8">
              <div className="w-16 h-16 bg-[#1e224f] rounded-full flex items-center justify-center text-white font-bold text-2xl border border-blue-500/20 shadow-lg">50</div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-white font-bold text-2xl tracking-tight">Nifty 50</h3>
                  <span className="text-[11px] bg-slate-800 px-2 py-1 rounded text-slate-400 font-black tracking-widest">NIFTY</span>
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(34,197,94,0.5)]"></div>
                </div>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-4xl font-black text-white font-mono tracking-tighter">
                    {niftyData ? niftyData.last.toLocaleString('en-IN') : '24,274.30'}
                  </span>
                  <span className="text-slate-500 text-sm font-bold opacity-60">INR</span>
                  <span className={`font-bold text-xl ml-2 ${niftyData?.percentChange >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                    {niftyData ? (niftyData.percentChange > 0 ? '+' : '') + niftyData.percentChange : '+1.16'}%
                  </span>
                </div>
              </div>
            </div>
            <div className="h-[550px] w-full rounded-2xl overflow-hidden border border-white/5 bg-black/10">
              <div id="tradingview_chart_v3" ref={chartRef} className="w-full h-full" />
            </div>
          </div>

          <div className="flex-1 min-w-[350px] bg-[#111827] border border-slate-800 rounded-[2rem] p-8 shadow-2xl h-fit">
            <h3 className="text-white font-black text-xs mb-10 uppercase tracking-[0.3em] text-slate-500 border-b border-slate-800/50 pb-4">Major indices</h3>
            <div className="flex flex-col gap-8">
              {majorIndices.map((item) => (
                <div 
                  key={item.code} 
                  onClick={() => navigate(`/market-summary/${item.code.toLowerCase()}`)} 
                  className="flex items-center justify-between group cursor-pointer hover:bg-white/[0.03] -mx-2 p-3 rounded-2xl transition-all duration-300"
                >
                  <div className="flex items-center gap-5">
                    <div className={`w-14 h-14 ${item.color} rounded-full flex items-center justify-center text-white font-black text-sm shadow-[0_4px_12px_rgba(0,0,0,0.3)] group-hover:scale-110 transition-transform`}>{item.val}</div>
                    <div>
                      <h4 className="text-white font-bold text-lg group-hover:text-blue-400 transition-colors tracking-tight">{item.name}</h4>
                      <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest opacity-80">{item.code}</span>
                    </div>
                  </div>
                  <ChevronRight size={20} className="text-slate-800 group-hover:text-white group-hover:translate-x-1 transition-all" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className={`grid gap-6 w-full transition-all duration-500 ${expandedBox ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-3'}`}>
        <div 
          onClick={() => !expandedBox && toggleExpand('crypto')}
          className={`bg-[#111827] border border-slate-800 rounded-[2rem] p-6 shadow-xl flex flex-col transition-all duration-500 cursor-pointer 
            ${expandedBox === 'crypto' ? 'h-[650px] border-blue-500/50' : expandedBox ? 'hidden' : 'h-[380px] hover:border-slate-600'}`}
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[10px] text-slate-500 font-black uppercase tracking-[0.3em]">Crypto Market Cap</h3>
            {expandedBox === 'crypto' ? (
              <X onClick={(e) => { e.stopPropagation(); toggleExpand('crypto'); }} className="text-slate-500 hover:text-white cursor-pointer" size={20} />
            ) : (
              <Maximize2 className="text-slate-700 opacity-0 group-hover:opacity-100 transition-opacity" size={14} />
            )}
          </div>
          <div className="flex-1" ref={cryptoRef} />
        </div>

        <div 
          onClick={() => !expandedBox && toggleExpand('usd')}
          className={`bg-[#111827] border border-slate-800 rounded-[2rem] p-6 shadow-xl flex flex-col transition-all duration-500 cursor-pointer 
            ${expandedBox === 'usd' ? 'h-[650px] border-blue-500/50' : expandedBox ? 'hidden' : 'h-[380px] hover:border-slate-600'}`}
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[10px] text-slate-500 font-black uppercase tracking-[0.3em]">USD / INR</h3>
            {expandedBox === 'usd' ? (
              <X onClick={(e) => { e.stopPropagation(); toggleExpand('usd'); }} className="text-slate-500 hover:text-white cursor-pointer" size={20} />
            ) : (
              <Maximize2 className="text-slate-700" size={14} />
            )}
          </div>
          <div className="flex-1" ref={usdRef} />
        </div>

        <div 
          onClick={() => !expandedBox && toggleExpand('yield')}
          className={`bg-[#111827] border border-slate-800 rounded-[2rem] p-6 shadow-xl flex flex-col transition-all duration-500 cursor-pointer 
            ${expandedBox === 'yield' ? 'h-[650px] border-blue-500/50' : expandedBox ? 'hidden' : 'h-[380px] hover:border-slate-600'}`}
        >
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-[10px] text-slate-500 font-black uppercase tracking-[0.3em]">India 10Y Yield</h3>
            {expandedBox === 'yield' ? (
              <X onClick={(e) => { e.stopPropagation(); toggleExpand('yield'); }} className="text-slate-500 hover:text-white cursor-pointer" size={20} />
            ) : (
              <Maximize2 className="text-slate-700" size={14} />
            )}
          </div>
          <div className="flex-1" ref={yieldRef} />
        </div>
      </div>

      <div className="w-full mt-16">
        <h2 className="text-white text-xl font-bold mb-6">
          Top stories <span className="text-slate-500">›</span>
        </h2>
        <div className="bg-[#111827] border border-slate-800 rounded-[2rem] p-4">
          <div ref={newsRef} />
        </div>
      </div>

      {/* ✅ US STOCKS SECTION */}
      <div className="mt-16 relative group">
        <h2 className="text-white text-xl font-bold mb-6">
          US stocks <span className="text-slate-500">›</span>
        </h2>

        <button
          onClick={() => scroll("left")}
          className="absolute left-0 top-[60%] -translate-y-1/2 z-10 bg-[#1e293b]/90 p-2 rounded-full border border-slate-700 hover:bg-[#334155] text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
        >
          ‹
        </button>

        <button
          onClick={() => scroll("right")}
          className="absolute right-0 top-[60%] -translate-y-1/2 z-10 bg-[#1e293b]/90 p-2 rounded-full border border-slate-700 hover:bg-[#334155] text-white backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"
        >
          ›
        </button>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto no-scrollbar scroll-smooth px-2 pb-4"
        >
          {usStocks.map((stock, i) => (
            <div
              key={i}
              className="min-w-[200px] bg-[#111827] p-5 rounded-xl border border-slate-800 hover:border-slate-600 transition-colors"
            >
              <h3 className="text-white font-bold">{stock.name}</h3>
              <p className="text-slate-400 text-sm">{stock.price} USD</p>
              <p className={stock.change > 0 ? "text-green-400" : "text-red-400"}>
                {stock.change > 0 ? "+" : ""}
                {stock.change}%
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MarketChart;