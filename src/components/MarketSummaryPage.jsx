import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const MarketSummaryPage = () => {
  const navigate = useNavigate();

  /* =========================
     🔥 TICKER DATA
  ========================= */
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

  /* =========================
     📊 INDICES DATA
  ========================= */
  const symbols = [
    { name: "Nifty 50", symbol: "^NSEI" },
    { name: "Sensex", symbol: "^BSESN" },
    { name: "Nifty Bank", symbol: "^NSEBANK" },
    { name: "Nifty IT", symbol: "^CNXIT" },
    { name: "India VIX", symbol: "^INDIAVIX" },
    { name: "Nifty Pharma", symbol: "^CNXPHARMA" },
  ];

  const fallbackData = [
    { name: "Nifty 50", price: 24200, change: 0.8 },
    { name: "Sensex", price: 77500, change: 0.87 },
    { name: "Nifty Bank", price: 55500, change: 0.25 },
    { name: "Nifty IT", price: 35000, change: -0.4 },
    { name: "India VIX", price: 17.4, change: -3.2 },
    { name: "Nifty Pharma", price: 18000, change: 0.3 },
  ];

  const [data, setData] = useState(fallbackData);
  const [index, setIndex] = useState(0);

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

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 15000);
    return () => clearInterval(interval);
  }, []);

  const next = () => {
    if (index < data.length - 3) setIndex(index + 1);
  };

  const prev = () => {
    if (index > 0) setIndex(index - 1);
  };

  /* =========================
     🔥 TICKER ITEM
  ========================= */
  const TickerItem = ({ item }) => (
    <div className="flex items-center gap-6 px-8 text-sm whitespace-nowrap">
      <span className="text-slate-400 font-semibold">
        {item.name}
      </span>

      <span className="text-white font-mono">
        {item.price?.toLocaleString()}
      </span>

      <span
        className={`font-bold ${
          item.change >= 0 ? "text-green-400" : "text-red-400"
        }`}
      >
        {item.change > 0 ? "+" : ""}
        {item.change?.toFixed(2)}%
      </span>
    </div>
  );

  return (
    <div className="w-full pt-10 px-20">

      
      <div className="overflow-hidden border-b border-slate-800 mb-10 h-12 flex items-center">
        <div className="flex w-max animate-ticker">

          
          {tickerData.map((item, i) => (
            <TickerItem key={"a" + i} item={item} />
          ))}

          {tickerData.map((item, i) => (
            <TickerItem key={"b" + i} item={item} />
          ))}

        </div>
      </div>

     
      <button
        onClick={() => navigate(-1)}
        className="group w-12 h-12 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-slate-400 hover:text-white hover:border-blue-500 transition-all mb-12"
      >
        <span className="group-hover:-translate-x-2 transition-transform">
          ←
        </span>
      </button>

      
      <h1 className="text-white font-black text-6xl tracking-tight ml-6">
        Markets, everywhere
      </h1>

     
      <div className="mt-16">
        <h2 className="text-white text-2xl font-bold mb-8">
          Indices <span className="text-slate-400">›</span>
        </h2>

        <div className="flex items-center gap-6">

          {index > 0 && (
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full bg-slate-800 hover:bg-blue-600 hover:scale-110 transition-all flex items-center justify-center"
            >
              ←
            </button>
          )}

          <div className="overflow-hidden w-[860px]">
            <div
              className="flex gap-6 transition-transform duration-500 ease-in-out"
              style={{
                transform: `translateX(-${index * cardWidth}px)`
              }}
            >
              {data.map((item) => (
                <div
                  key={item.name}
                  className="min-w-[260px] flex items-center gap-4 px-6 py-5 rounded-2xl bg-[#0f172a] hover:bg-[#1e293b] hover:scale-[1.05] transition-all cursor-pointer"
                >
                  <div className="w-12 h-12 bg-indigo-700 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {item.name[0]}
                  </div>

                  <div>
                    <p className="text-white font-semibold">{item.name}</p>

                    <div className="flex gap-2 text-sm">
                      <span className="text-white font-mono">
                        {item.price?.toLocaleString()} INR
                      </span>

                      <span
                        className={`font-bold ${
                          item.change >= 0
                            ? "text-green-400"
                            : "text-red-400"
                        }`}
                      >
                        {item.change > 0 ? "+" : ""}
                        {item.change?.toFixed(2)}%
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {index < data.length - 3 && (
            <button
              onClick={next}
              className="w-12 h-12 rounded-full bg-slate-800 hover:bg-blue-600 hover:scale-110 transition-all flex items-center justify-center"
            >
              →
            </button>
          )}

        </div>
      </div>
    </div>
  );
};

export default MarketSummaryPage;