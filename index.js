import { useEffect, useState } from "react";
import axios from "axios";

export default function Home() {
  const [prices, setPrices] = useState({});

  const exchanges = {
    Binance: "https://api.binance.com/api/v3/ticker/price?symbol=",
    Coinbase: "https://api.coinbase.com/v2/prices/",
    Kraken: "https://api.kraken.com/0/public/Ticker?pair=",
    Bybit: "https://api.bybit.com/v2/public/tickers?symbol=",
    Bitget: "https://api.bitget.com/api/spot/v1/market/ticker?symbol=",
    MEXC: "https://www.mexc.com/open/api/v2/market/ticker?symbol=",
  };

  async function fetchPrices() {
    let data = {};
    try {
      // BTC & SOL on each exchange
      // Binance
      const binanceBTC = await axios.get(exchanges.Binance + "BTCUSDT");
      const binanceSOL = await axios.get(exchanges.Binance + "SOLUSDT");
      data.Binance = { BTC: parseFloat(binanceBTC.data.price), SOL: parseFloat(binanceSOL.data.price) };

      // Coinbase
      const coinbaseBTC = await axios.get(exchanges.Coinbase + "BTC-USD/spot");
      const coinbaseSOL = await axios.get(exchanges.Coinbase + "SOL-USD/spot");
      data.Coinbase = { BTC: parseFloat(coinbaseBTC.data.data.amount), SOL: parseFloat(coinbaseSOL.data.data.amount) };

      // Kraken
      const krakenBTC = await axios.get(exchanges.Kraken + "XBTUSDT");
      const krakenSOL = await axios.get(exchanges.Kraken + "SOLUSDT");
      data.Kraken = { BTC: parseFloat(krakenBTC.data.result.XXBTZUSDT.c[0]), SOL: parseFloat(krakenSOL.data.result.SOLUSDT.c[0]) };

      // Bybit
      const bybitBTC = await axios.get(exchanges.Bybit + "BTCUSDT");
      const bybitSOL = await axios.get(exchanges.Bybit + "SOLUSDT");
      data.Bybit = { BTC: parseFloat(bybitBTC.data.result[0].last_price), SOL: parseFloat(bybitSOL.data.result[0].last_price) };

      // Bitget
      const bitgetBTC = await axios.get(exchanges.Bitget + "BTCUSDT");
      const bitgetSOL = await axios.get(exchanges.Bitget + "SOLUSDT");
      data.Bitget = { BTC: parseFloat(bitgetBTC.data.data.last), SOL: parseFloat(bitgetSOL.data.data.last) };

      // MEXC
      const mexcBTC = await axios.get(exchanges.MEXC + "BTC_USDT");
      const mexcSOL = await axios.get(exchanges.MEXC + "SOL_USDT");
      data.MEXC = { BTC: parseFloat(mexcBTC.data.data[0].last), SOL: parseFloat(mexcSOL.data.data[0].last) };

      setPrices(data);
    } catch (err) {
      console.error("Error fetching prices", err);
    }
  }

  useEffect(() => {
    fetchPrices();
    const interval = setInterval(fetchPrices, 10000);
    return () => clearInterval(interval);
  }, []);

  const getColor = (value, allValues) => {
    if (value === Math.max(...allValues)) return "text-green-500";
    if (value === Math.min(...allValues)) return "text-red-500";
    return "text-white";
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <h1 className="text-2xl font-bold mb-6">BTC & SOL Price Comparator</h1>
      <table className="w-full text-left border-collapse">
        <thead>
          <tr>
            <th className="border-b border-gray-600 p-2">Exchange</th>
            <th className="border-b border-gray-600 p-2">BTC (USDT)</th>
            <th className="border-b border-gray-600 p-2">SOL (USDT)</th>
          </tr>
        </thead>
        <tbody>
          {Object.keys(prices).map((exchange) => {
            const btcValues = Object.values(prices).map((e) => e.BTC);
            const solValues = Object.values(prices).map((e) => e.SOL);
            return (
              <tr key={exchange}>
                <td className="p-2">{exchange}</td>
                <td className={`p-2 ${getColor(prices[exchange].BTC, btcValues)}`}>
                  {prices[exchange].BTC}
                </td>
                <td className={`p-2 ${getColor(prices[exchange].SOL, solValues)}`}>
                  {prices[exchange].SOL}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}