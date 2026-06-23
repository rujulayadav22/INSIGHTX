import React, { useEffect, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ChevronLeft, Newspaper, Activity } from "lucide-react";

const IndexDetailPage = () => {
  const { indexCode } = useParams();
  const navigate = useNavigate();
  
  const chartContainerRef = useRef();
  const newsContainerRef = useRef();

  const symbolMap = {
    sensex: "BSE:SENSEX",
    nifty: "NSE:NIFTY",
    spx: "SP:SPX",
    ndx: "NASDAQ:NDX",
    ni225: "TVC:NI225",
      ukx: "TVC:UKX",       
  };

  const currentSymbol = symbolMap[indexCode] || "BSE:SENSEX";

  useEffect(() => {
    const injectWidget = (container, scriptSrc, config) => {
      if (!container) return;
      container.innerHTML = ""; 
      const script = document.createElement("script");
      script.src = scriptSrc;
      script.type = "text/javascript";
      script.async = true;
      script.innerHTML = JSON.stringify(config);
      container.appendChild(script);
    };

    injectWidget(
      chartContainerRef.current,
      "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js",
      {
        autosize: true,
        symbol: currentSymbol,
        interval: "5",
        timezone: "Etc/UTC",
        theme: "dark",
        style: "3",
        locale: "en",
        enable_publishing: false,
        hide_top_toolbar: true,
        hide_legend: false,
        save_image: false,
        backgroundColor: "rgba(11, 18, 39, 1)",
        gridColor: "rgba(42, 46, 57, 0.06)",
        container_id: "chart_id_" + indexCode
      }
    );

  
    injectWidget(
      newsContainerRef.current,
      "https://s3.tradingview.com/external-embedding/embed-widget-timeline.js",
      {
        feedMode: "all_symbols",
        symbol: currentSymbol,
        isTransparent: true,
        displayMode: "regular",
        width: "100%",
        height: "100%",
        colorTheme: "dark",
        locale: "en"
      }
    );
  }, [indexCode, currentSymbol]);

  return (
    <div className="p-8 bg-[#0d141d] text-[#dce3f0] min-h-screen">
      
      <div className="flex items-center justify-between mb-6">
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-500 hover:text-white transition-all group">
          <ChevronLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
          <span className="uppercase font-black text-[10px] tracking-widest">Exit Terminal</span>
        </button>
        <div className="flex items-center gap-2 text-[10px] font-black text-slate-600 uppercase tracking-widest">
          <Activity size={12} className="text-blue-500 animate-pulse" /> Live Node: {currentSymbol}
        </div>
      </div>

      <h1 className="text-5xl font-black tracking-tighter uppercase mb-8">
        {indexCode} <span className="text-blue-500 text-sm tracking-[0.4em] font-mono">/PORTAL</span>
      </h1>

      
      <div className="flex flex-col gap-8 max-w-6xl mx-auto">
        
      
        <div className="w-full bg-[#0b1227] border border-slate-800/50 rounded-[2.5rem] shadow-2xl overflow-hidden h-[550px] relative">
           <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
           <div className="tradingview-widget-container" ref={chartContainerRef} style={{ height: "100%", width: "100%" }}>
             <div id={"chart_id_" + indexCode}></div>
           </div>
        </div>

      
        <div className="w-full bg-[#0b1227] border border-slate-800/50 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col h-[500px]">
           <div className="p-6 border-b border-slate-800/50 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Newspaper size={16} className="text-blue-500" />
                <span className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400">Market Intelligence</span>
              </div>
              <span className="text-[9px] font-bold text-slate-600 font-mono tracking-widest uppercase italic">Real-time Feed</span>
           </div>
           
           <div className="flex-1 p-4" ref={newsContainerRef}>
             
           </div>
        </div>

      </div>
    </div>
  );
};

export default IndexDetailPage;