import { useQuery } from '@tanstack/react-query';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { fetchStockHistory } from '../services/stockService';

interface StockChartProps {
  symbol: string;
  days?: number;
}

export default function StockChart({ symbol, days = 30 }: StockChartProps) {
  const now = Math.floor(Date.now() / 1000);
  const from = now - days * 24 * 60 * 60;

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['history', symbol, days],
    queryFn: () => fetchStockHistory(symbol, 'D', from, now),
    staleTime: 1000 * 60 * 10,
    retry: false,
    enabled: true // You can set this to false to disable charts if API doesn't support it
  });

  if (isLoading) {
    return (
      <div className="my-6 p-4 bg-white rounded shadow-md">
        <h2 className="text-xl font-semibold mb-4">{symbol} — Last {days} Days</h2>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          <span className="ml-2">Loading chart...</span>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="my-6 p-4 bg-white rounded shadow-md">
        <h2 className="text-xl font-semibold mb-4">{symbol} — Last {days} Days</h2>
        <div className="text-red-500 text-center p-4">
          Unable to load chart data. {(error as Error).message}
        </div>
      </div>
    );
  }

  const chartData = data?.timestamps.map((timestamp: number, index: number) => ({
    date: new Date(timestamp * 1000).toLocaleDateString(),
    price: data.closes[index]
  })) || [];

  return (
    <div className="my-6 p-4 bg-white rounded shadow-md">
      <h2 className="text-xl font-semibold mb-4">{symbol} — Last {days} Days</h2>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
          <XAxis 
            dataKey="date" 
            stroke="#6B7280"
            tick={{ fontSize: 12 }}
          />
          <YAxis 
            stroke="#6B7280"
            tick={{ fontSize: 12 }}
            domain={['dataMin - 5', 'dataMax + 5']}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#F9FAFB', 
              border: '1px solid #D1D5DB',
              borderRadius: '6px'
            }}
            formatter={(value: number) => [`$${value.toFixed(2)}`, 'Price']}
          />
          <Line 
            type="monotone" 
            dataKey="price" 
            stroke="#3B82F6" 
            strokeWidth={2}
            dot={false}
            activeDot={{ r: 4, fill: '#3B82F6' }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}