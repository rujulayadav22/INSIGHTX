import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const MarketSummaryPage = () => {
  const navigate = useNavigate();

  const [tickerData, setTickerData] = useState([
    { name: "NIFTY", price: 24200, change: 0.8 },
    { name: "SENSEX", price: 77500, change: 0.87 },
    { name: "BANK", price: 55500, change: 0.25 },
  ]);

  const tickerSymbols = [
    { name: "NIFTY", symbol: "^NSEI" },
    { name: "SENSEX", symbol: "^BSESN" },
    { name: "BANK", symbol: "^NSEBANK" },
    { name: "VIX", symbol: "^INDIAVIX" },
    { name: "IT", symbol: "^CNXIT" },
  ];

  const fetchTicker = async () => {
    try {
      const res = await axios.get(
        "https://api.allorigins.win/raw?url=" +
          encodeURIComponent(
            "https://query1.finance.yahoo.com/v7/finance/quote?symbols=^NSEI,^BSESN,^NSEBANK,^INDIAVIX,^CNXIT"
          )
      );

      const result = res.data.quoteResponse.result;

      const formatted = result.map((item, i) => ({
        name: tickerSymbols[i].name,
        price: item.regularMarketPrice,
        change: item.regularMarketChangePercent,
      }));

      setTickerData(formatted);
    } catch (err) {
      console.log("Ticker error:", err);
    }
  };

  useEffect(() => {
    fetchTicker();
    const interval = setInterval(fetchTicker, 12000);
    return () => clearInterval(interval);
  }, []);

  const symbols = [
    { name: "Nifty 50", symbol: "^NSEI" },
    { name: "Sensex", symbol: "^BSESN" },
    { name: "Nifty Bank", symbol: "^NSEBANK" },
    { name: "Nifty IT", symbol: "^CNXIT" },
    { name: "India VIX", symbol: "^INDIAVIX" },
    { name: "Nifty Pharma", symbol: "^CNXPHARMA" },
  ];

  const worldSymbols = [
    { name: "Nikkei 225", symbol: "^N225" },
    { name: "FTSE 100", symbol: "^FTSE" },
    { name: "DAX", symbol: "^GDAXI" },
    { name: "CAC 40", symbol: "^FCHI" },
    { name: "FTSE MIB", symbol: "FTSEMIB.MI" },
  ];

  const indianStockSymbols = [
    { name: "Reliance", symbol: "RELIANCE.NS" },
    { name: "TCS", symbol: "TCS.NS" },
    { name: "HDFC Bank", symbol: "HDFCBANK.NS" },
    { name: "ICICI Bank", symbol: "ICICIBANK.NS" },
    { name: "Infosys", symbol: "INFY.NS" },
    { name: "Tata Motors", symbol: "TATAMOTORS.NS" },
    { name: "HUL", symbol: "HINDUNILVR.NS" },
    { name: "SBI", symbol: "SBIN.NS" },
    { name: "Adani Enterprises", symbol: "ADANIENT.NS" },
    { name: "Adani Ports", symbol: "ADANIPORTS.NS" },
    { name: "Bharti Airtel", symbol: "BHARTIARTL.NS" },
    { name: "ITC", symbol: "ITC.NS" },
  ];

  const fallbackData = [
    { name: "Nifty 50", price: 24200, change: 0.8 },
    { name: "Sensex", price: 77500, change: 0.87 },
    { name: "Nifty Bank", price: 55500, change: 0.25 },
    { name: "Nifty IT", price: 35000, change: -0.4 },
    { name: "India VIX", price: 17.4, change: -3.2 },
    { name: "Nifty Pharma", price: 18000, change: 0.3 },
  ];

  const worldFallback = [
    { name: "Nikkei 225", price: 38000, change: 0.5 },
    { name: "FTSE 100", price: 8000, change: -0.2 },
    { name: "DAX", price: 18000, change: 0.3 },
    { name: "CAC 40", price: 7500, change: 0.1 },
    { name: "FTSE MIB", price: 33000, change: -0.4 },
  ];

  const [data, setData] = useState(fallbackData);
  const [index, setIndex] = useState(0);

  const [worldData, setWorldData] = useState(worldFallback);
  const [worldIndex, setWorldIndex] = useState(0);

  const [indianData, setIndianData] = useState([
    { name: "Reliance", price: 2950, change: 0.5 },
    { name: "TCS", price: 3800, change: -0.2 },
    { name: "HDFC Bank", price: 1500, change: 0.1 },
    { name: "ICICI Bank", price: 1100, change: 0.4 },
    { name: "Infosys", price: 1450, change: -0.1 },
  ]);
  const [indianIndex, setIndianIndex] = useState(0);

  const cardWidth = 280;

  const fetchData = async () => {
    try {
      const res = await axios.get(
        "https://api.allorigins.win/raw?url=" +
          encodeURIComponent(
            "https://query1.finance.yahoo.com/v7/finance/quote?symbols=^NSEI,^BSESN,^NSEBANK,^CNXIT,^INDIAVIX,^CNXPHARMA"
          )
      );
      const result = res.data.quoteResponse.result;
      const formatted = result.map((item, i) => ({
        name: symbols[i].name,
        price: item.regularMarketPrice,
        change: item.regularMarketChangePercent,
      }));
      setData(formatted);
    } catch (err) {
      console.log("Indices error:", err);
    }
  };

  const fetchWorldData = async () => {
    try {
      const res = await axios.get(
        "https://api.allorigins.win/raw?url=" +
          encodeURIComponent(
            "https://query1.finance.yahoo.com/v7/finance/quote?symbols=^N225,^FTSE,^GDAXI,^FCHI,FTSEMIB.MI"
          )
      );
      const result = res.data.quoteResponse.result;
      const formatted = result.map((item, i) => ({
        name: worldSymbols[i]?.name,
        price: item.regularMarketPrice,
        change: item.regularMarketChangePercent,
      }));
      setWorldData(formatted);
    } catch (err) {
      console.log("World error:", err);
    }
  };

  const fetchIndianData = async () => {
    try {
      const symbolsStr = indianStockSymbols.map((s) => s.symbol).join(",");
      const res = await axios.get(
        "https://api.allorigins.win/raw?url=" +
          encodeURIComponent(
            `https://query1.finance.yahoo.com/v7/finance/quote?symbols=${symbolsStr}`
          )
      );
      const result = res.data.quoteResponse.result;
      const formatted = result.map((item, i) => ({
        name: indianStockSymbols[i].name,
        price: item.regularMarketPrice,
        change: item.regularMarketChangePercent,
      }));
      setIndianData(formatted);
    } catch (err) {
      console.log("Indian Stocks error:", err);
    }
  };

  useEffect(() => {
    fetchData();
    fetchWorldData();
    fetchIndianData();

    const interval1 = setInterval(fetchData, 15000);
    const interval2 = setInterval(fetchWorldData, 15000);
    const interval3 = setInterval(fetchIndianData, 15000);

    return () => {
      clearInterval(interval1);
      clearInterval(interval2);
      clearInterval(interval3);
    };
  }, []);

  const next = () => { if (index < data.length - 3) setIndex(index + 1); };
  const prev = () => { if (index > 0) setIndex(index - 1); };
  const nextWorld = () => { if (worldIndex < worldData.length - 3) setWorldIndex(worldIndex + 1); };
  const prevWorld = () => { if (worldIndex > 0) setWorldIndex(worldIndex - 1); };
  const nextIndian = () => { if (indianIndex < indianData.length - 3) setIndianIndex(indianIndex + 1); };
  const prevIndian = () => { if (indianIndex > 0) setIndianIndex(indianIndex - 1); };

  const TradingViewChart = () => {
    const containerRef = useRef();
    useEffect(() => {
      if (!containerRef.current) return;
      containerRef.current.innerHTML = "";
      const script = document.createElement("script");
      script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
      script.async = true;
      script.innerHTML = JSON.stringify({
        autosize: true,
        symbol: "BSE:SENSEX",
        interval: "5",
        timezone: "Asia/Kolkata",
        theme: "dark",
        style: "1",
        locale: "en",
        allow_symbol_change: true,
      });
      containerRef.current.appendChild(script);
    }, []);
    return (
      <div className="w-full h-[450px] mt-16">
        <div ref={containerRef} className="h-full" />
      </div>
    );
  };

  // --- NEW: INDIAN STOCKS AREA CHART ---
  const IndianStocksChart = () => {
    const containerRef = useRef();
    useEffect(() => {
      if (!containerRef.current) return;
      containerRef.current.innerHTML = "";
      const script = document.createElement("script");
      script.src = "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
      script.async = true;
      script.innerHTML = JSON.stringify({
        autosize: true,
        symbol: "NSE:NIFTY",
        interval: "D",
        timezone: "Asia/Kolkata",
        theme: "dark",
        style: "3", 
        locale: "en",
        enable_publishing: false,
        hide_top_toolbar: false,
        allow_symbol_change: true,
        container_id: "tradingview_indian",
      });
      containerRef.current.appendChild(script);
    }, []);
    return (
      <div className="w-full h-[500px] mt-10 rounded-xl overflow-hidden border border-slate-800">
        <div ref={containerRef} id="tradingview_indian" className="h-full" />
      </div>
    );
  };

  const TickerItem = ({ item }) => (
    <div className="flex items-center gap-6 px-8 text-sm whitespace-nowrap">
      <span className="text-slate-400 font-semibold">{item.name}</span>
      <span className="text-white font-mono">{item.price?.toLocaleString()}</span>
      <span className={`font-bold ${item.change >= 0 ? "text-green-400" : "text-red-400"}`}>
        {item.change > 0 ? "+" : ""}{item.change?.toFixed(2)}%
      </span>
    </div>
  );

  return (
    <div className="w-full pt-10 px-20 pb-20">
      {/* Ticker */}
      <div className="overflow-hidden border-b border-slate-800 mb-10 h-12 flex items-center">
        <div className="flex w-max animate-ticker">
          {tickerData.map((item, i) => <TickerItem key={"a" + i} item={item} />)}
          {tickerData.map((item, i) => <TickerItem key={"b" + i} item={item} />)}
        </div>
      </div>

      <h1 className="text-white font-black text-6xl tracking-tight ml-6">Markets, everywhere</h1>

      <div className="mt-16">
        <h2 className="text-white text-2xl font-bold mb-8">Indices <span className="text-slate-400">›</span></h2>
        <div className="flex items-center gap-6">
          {index > 0 && <button className="w-10 h-10 rounded-full bg-slate-800 text-white flex items-center justify-center transition" onClick={prev}>←</button>}
          <div className="overflow-hidden w-[860px]">
            <div className="flex gap-6 transition-transform duration-500" style={{ transform: `translateX(-${index * cardWidth}px)` }}>
              {data.map((item) => (
                <div key={item.name} className="min-w-[260px] p-5 bg-[#0f172a] rounded-2xl">
                  <p className="text-white">{item.name}</p>
                  <div className="flex gap-2 text-sm">
                    <span className="text-white">{item.price?.toLocaleString()}</span>
                    <span className={item.change >= 0 ? "text-green-400" : "text-red-400"}>
                      {item.change > 0 ? "+" : ""}{item.change?.toFixed(2)}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {index < data.length - 3 && <button className="w-10 h-10 rounded-full bg-slate-800 text-white flex items-center justify-center transition" onClick={next}>→</button>}
        </div>
      </div>

      <TradingViewChart />

      {/* World Indices */}
      <div className="mt-16">
        <h2 className="text-white text-2xl font-bold mb-8">World indices <span className="text-slate-400">›</span></h2>
        <div className="flex items-center gap-6">
          {worldIndex > 0 && <button className="w-10 h-10 rounded-full bg-slate-800 text-white flex items-center justify-center transition" onClick={prevWorld}>←</button>}
          <div className="overflow-hidden w-[860px]">
            <div className="flex gap-6 transition-transform duration-500" style={{ transform: `translateX(-${worldIndex * cardWidth}px)` }}>
              {worldData.map((item) => (
                <div key={item.name} className="min-w-[260px] p-5 bg-[#0f172a] rounded-2xl">
                  <p className="text-white">{item.name}</p>
                  <p className="text-white">{item.price?.toLocaleString()}</p>
                  <p className={item.change >= 0 ? "text-green-400" : "text-red-400"}>{item.change?.toFixed(2)}%</p>
                </div>
              ))}
            </div>
          </div>
          {worldIndex < worldData.length - 3 && <button className="w-10 h-10 rounded-full bg-slate-800 text-white flex items-center justify-center transition" onClick={nextWorld}>→</button>}
        </div>
      </div>

      <div className="mt-16">
        <h2 className="text-white text-2xl font-bold mb-8">Indian Stocks <span className="text-slate-400">›</span></h2>
        <div className="flex items-center gap-6">
          {indianIndex > 0 && <button className="w-10 h-10 rounded-full bg-slate-800 text-white flex items-center justify-center transition hover:bg-slate-700" onClick={prevIndian}>←</button>}
          <div className="overflow-hidden w-[860px]">
            <div className="flex gap-6 transition-transform duration-500" style={{ transform: `translateX(-${indianIndex * cardWidth}px)` }}>
              {indianData.map((item) => (
                <div key={item.name} className="min-w-[260px] p-5 bg-[#0f172a] rounded-2xl">
                  <p className="text-white">{item.name}</p>
                  <p className="text-white">{item.price?.toLocaleString()}</p>
                  <p className={item.change >= 0 ? "text-green-400" : "text-red-400"}>{item.change?.toFixed(2)}%</p>
                </div>
              ))}
            </div>
          </div>
          {indianIndex < indianData.length - 3 && <button className="w-10 h-10 rounded-full bg-slate-800 text-white flex items-center justify-center transition hover:bg-slate-700" onClick={nextIndian}>→</button>}
        </div>
      </div>

      <IndianStocksChart />
      
    </div>
  );
};

export default MarketSummaryPage;