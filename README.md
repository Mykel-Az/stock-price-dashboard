# 📈 Stock Dashboard

A real-time stock price tracking dashboard built with React, TypeScript, and Tailwind CSS. Displays live stock data in a responsive table format with search, sorting, and management capabilities.

## 🚀 Features

### Core Requirements
- **Real-time stock data** - Fetches current prices and percentage changes
- **Responsive table layout** - Clean, mobile-friendly design with Tailwind CSS
- **Live updates** - Auto-refreshes stock data every 3 minutes

### Enhanced Features
- **Loading states** - Animated spinners while fetching data
- **Search functionality** - Add any stock symbol to track
- **Sorting capabilities** - Sort by price or percentage change (ascending/descending)
- **Error handling** - Graceful handling of API failures and invalid symbols
- **Stock management** - Remove stocks from tracking list
- **Auto-refresh** - Background updates with React Query caching

### Optional Chart Feature
- **Historical price charts** - 30-day price history visualization (requires paid API plan)

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Data Fetching**: Axios + TanStack Query (React Query)
- **Charts**: Recharts (for historical data visualization)
- **API**: Finnhub Stock API

## 📦 Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd stock-dashboard
```

2. Install dependencies
```bash
npm install
```

3. Create environment file
```bash
cp .env.example .env
```

4. Add your Finnhub API key to `.env`
```env
VITE_FINNHUB_KEY=your_api_key_here
```

5. Start the development server
```bash
npm run dev
```

## 🔑 API Setup

1. Get a free API key from [Finnhub](https://finnhub.io/)
2. Add the key to your `.env` file as `VITE_FINNHUB_KEY`
3. The free tier supports real-time quotes but historical data requires a paid plan

## 🖥️ Usage

1. **View stocks** - Default stocks (AAPL, GOOGL, MSFT, AMZN, TSLA) load automatically
2. **Add stocks** - Enter any stock symbol in the search bar
3. **Sort data** - Click sort buttons to organize by price or percentage change
4. **Remove stocks** - Use the remove button on any row
5. **Auto-updates** - Data refreshes automatically every 3 minutes

## 🌐 Deployment

This project is configured for easy deployment to:

### Vercel
```bash
npm run build
# Deploy to Vercel via GitHub integration or CLI
```

### Netlify
```bash
npm run build
# Deploy dist/ folder to Netlify
```

### GitHub Pages
```bash
npm run build
# Configure GitHub Pages to serve from dist/ folder
```

## 🏗️ Project Structure

```
src/
├── components/
│   ├── SearchBar.tsx       # Stock symbol search input
│   ├── StockTable.tsx      # Main table with sorting logic
│   └── StockChart.tsx      # Historical chart component
├── services/
│   └── stockService.ts     # API calls to Finnhub
└── App.tsx                 # Main application component
```

## 🎯 Design Decisions

- **React Query** for efficient data fetching, caching, and auto-refresh
- **TypeScript** for type safety and better developer experience
- **Component composition** for maintainable, reusable code
- **Tailwind CSS** for rapid, responsive styling
- **Error boundaries** at component level for graceful failures

## 🔧 Configuration

### Environment Variables
- `VITE_FINNHUB_KEY` - Your Finnhub API key (required)

### Customization
- Change default stocks in `StockTable.tsx`
- Adjust refresh interval (currently 3 minutes)
- Modify chart timeframe (currently 30 days)

## 📊 API Rate Limits

- **Free tier**: 60 calls/minute
- **Caching**: 3-minute cache to optimize API usage
- **Auto-refresh**: Configurable interval (default: 3 minutes)

## 🐛 Known Limitations

- Historical charts require paid Finnhub plan
- Some penny stocks may not have data available
- Rate limits apply based on your API plan

## 🚀 Future Enhancements

- Portfolio tracking with buy/sell functionality
- Price alerts and notifications
- Multiple timeframe charts (1D, 1W, 1M, 1Y)
- Stock news integration
- Performance metrics and analytics
- Dark mode theme

<!-- ## 📝 License

MIT License - feel free to use this project as a starting point for your own stock tracking applications. -->