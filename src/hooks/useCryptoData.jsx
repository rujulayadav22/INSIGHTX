import { useState, useEffect } from 'react';
import axios from 'axios';

export const useCryptoData = () => {
  const [data, setData] = useState({
    global: null,
    bitcoin: null,
    loading: true
  });

  const fetchData = async () => {
    try {
      const [globalRes, btcRes] = await Promise.all([
        axios.get('https://api.coingecko.com/api/v3/global'),
        axios.get('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd&include_24hr_change=true')
      ]);

      setData({
        global: globalRes.data.data,
        bitcoin: btcRes.data.bitcoin,
        loading: false
      });
    } catch (err) {
      console.error("Fetch error:", err);
    }
  };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 60000); // Auto-update every 60 seconds
    return () => clearInterval(interval);
  }, []);

  return data;
};