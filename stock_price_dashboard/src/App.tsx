import StockTable from "./components/StockTable";
// import StockChart from "./components/StockCharts";

function App() {
  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">📈 Stock Dashboard</h1>
      <StockTable />
      {/* <StockChart symbol="AAPL" />  */}
    </div>
  );
}

export default App;
