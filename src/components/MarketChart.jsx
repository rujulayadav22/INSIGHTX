import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const MarketChart = ({ hideHeader = false }) => { // Added prop here
  const [niftyData, setNiftyData] = useState(null);
  const navigate = useNavigate();
  const chartRef = useRef(null);

  const fetchNseData = async () => {
    try {
      const proxy = "https://cors-anywhere.herokuapp.com/";
      const url = "https://www.nseindia.com/api/equity-stockIndices?index=NIFTY%2050";
      
      const response = await axios.get(proxy + url, {
        headers: {
          'User-Agent': 'Mozilla/5.0',
          'Accept': '*/*',
        }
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
      new window.TradingView.widget({
        container_id: chartRef.current.id,
        symbol: "NSE:NIFTY",
        interval: "5",
        theme: "dark",
        style: "1",
        locale: "en",
        toolbar_bg: "#111827",
        enable_publishing: false,
        hide_top_toolbar: true,
        hide_legend: true,
        save_image: false,
        autosize: true,
      });
    };

    chartRef.current.innerHTML = "";
    chartRef.current.appendChild(script);
  }, []);

  return (
    <div className="w-full">
      
      {!hideHeader && (
        <button 
          onClick={() => navigate('/market-summary')}
          className="flex items-center gap-1 text-white hover:text-blue-400 transition-all mb-4 group"
        >
          <h2 className="text-2xl font-medium tracking-tight">Market summary</h2>
          <span className="material-symbols-outlined text-2xl group-hover:translate-x-1 transition-transform">
            
          </span>
        </button>
      )}

      <div className="bg-[#111827] border border-slate-800 rounded-2xl p-8 shadow-xl">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-14 h-14 bg-[#2a316a] rounded-full flex items-center justify-center text-white font-bold text-xl">
            50
          </div>
          
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-white font-bold text-lg">Nifty 50</h3>
              <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded text-slate-400 font-bold uppercase">
                NIFTY
              </span>
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            </div>
            
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-black text-white font-mono tracking-tight">
                {niftyData ? niftyData.last.toLocaleString('en-IN') : '24,274.30'}
              </span>
              <span className="text-slate-500 text-xs font-bold font-mono">INR</span>
              <span className={`font-bold text-sm ml-1 ${
                niftyData?.percentChange >= 0 ? 'text-green-400' : 'text-red-400'
              }`}>
                {niftyData 
                  ? (niftyData.percentChange > 0 ? '+' : '') + niftyData.percentChange 
                  : '+1.16'}%
              </span>
            </div>
          </div>
        </div>

        <div className="h-[450px] w-full bg-black/20 rounded-xl overflow-hidden border border-white/5">
          <div
            id="tradingview_chart"
            ref={chartRef}
            className="w-full h-full"
          />
        </div>
      </div>
    </div>
  );
};

export default MarketChart;