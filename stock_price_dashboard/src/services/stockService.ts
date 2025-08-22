import axios from 'axios';

const API_KEY = import.meta.env.VITE_FINNHUB_KEY;
const BASE_URL = "https://finnhub.io/api/v1/";


export const fetchStockData = async (symbol: string) => {
    const { data } = await axios.get(`${BASE_URL}quote`, {
    params: { symbol, token: API_KEY },
  });
    if (!data || typeof data.c !== "number") { // `c` is current price
        throw new Error("Unexpected Finnhub response");
    }

    return {
        symbol,
        current: data.c,
        changePercent: ((data.c - data.pc) / data.pc) * 100, // c = current, pc = previous close
    };
};



export const fetchStockHistory = async (
  symbol: string,
  resolution: string = 'D',
  from: number,
  to: number
) => {
  const { data } = await axios.get(`${BASE_URL}/stock/candle`, {
    params: { symbol, resolution, from, to, token: API_KEY },
  });
  if (data.s !== 'ok' || !data.c) {
    throw new Error('Failed to fetch historical data');
  }
  return {
    timestamps: data.t,  // UNIX epoch times
    closes: data.c,      // closing prices
  };
};