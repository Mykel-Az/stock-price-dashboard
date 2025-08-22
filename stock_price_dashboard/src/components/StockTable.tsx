import { useState, useMemo } from "react";
import { useQueries } from "@tanstack/react-query";
import { fetchStockData } from "../services/stockService";
import SearchBar from "./SearchBar";

const LoadingSpinner = () => (
    <div className="flex items-center justify-center p-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
        <span className="ml-2">Loading stocks...</span>
    </div>
);

const StockTable = () => {
    const [stocks, setStocks] = useState(['AAPL', 'GOOGL', 'MSFT', 'AMZN', 'TSLA']);
    const [sortKey, setSortKey] = useState<"price" | "change" | null>(null);
    const [sortDirection, setSortDirection] = useState<"asc" | "desc">("desc");

    const stockQueries = useQueries({
        queries: stocks.map(symbol => ({
            queryKey: ["stock", symbol],
            queryFn: () => fetchStockData(symbol),
            staleTime: 1000 * 60 * 3,
            refetchInterval: 3 * 60 * 1000,
            retry: false,
        }))
    });

    const handleSearch = (symbol: string) => {
        if (!stocks.includes(symbol)) {
            setStocks((prev) => [...prev, symbol]);
        }
    };

    const handleSort = (key: "price" | "change") => {
        if (sortKey === key) {
            setSortDirection(prev => prev === "asc" ? "desc" : "asc");
        } else {
            setSortKey(key);
            setSortDirection("desc");
        }
    };

    const removeStock = (symbolToRemove: string) => {
        setStocks(prev => prev.filter(symbol => symbol !== symbolToRemove));
    };

    const sortedStocks = useMemo(() => {
        const stocksWithData = stocks.map((symbol, index) => ({
            symbol,
            query: stockQueries[index],
            data: stockQueries[index].data,
            isLoading: stockQueries[index].isLoading,
            isError: stockQueries[index].isError,
            error: stockQueries[index].error
        }));

        if (!sortKey) return stocksWithData;

        return [...stocksWithData].sort((a, b) => {
            const aValue = sortKey === "price" ? a.data?.current : a.data?.changePercent;
            const bValue = sortKey === "price" ? b.data?.current : b.data?.changePercent;

            if (aValue === undefined && bValue === undefined) return 0;
            if (aValue === undefined) return 1;
            if (bValue === undefined) return -1;

            const result = aValue - bValue;
            return sortDirection === "asc" ? result : -result;
        });
    }, [stocks, stockQueries, sortKey, sortDirection]);

    const getSortIcon = (key: "price" | "change") => {
        if (sortKey !== key) return "";
        return sortDirection === "asc" ? " ↑" : " ↓";
    };

    // Check if any stocks are still loading initially
    const isInitialLoading = stockQueries.some(query => query.isLoading && !query.data);

    if (isInitialLoading && stockQueries.every(query => query.isLoading)) {
        return (
            <div>
                <SearchBar onSearch={handleSearch} />
                <LoadingSpinner />
            </div>
        );
    }

    return (
        <div>
            <SearchBar onSearch={handleSearch} />

            <div className="mb-4">
                <button
                    onClick={() => handleSort("price")}
                    className={`p-2 mr-2 rounded ${sortKey === "price" ? "bg-blue-500 text-white" : "bg-gray-200 hover:bg-gray-300"}`}
                >
                    Sort by Price{getSortIcon("price")}
                </button>
                <button
                    onClick={() => handleSort("change")}
                    className={`p-2 rounded ${sortKey === "change" ? "bg-blue-500 text-white" : "bg-gray-200 hover:bg-gray-300"}`}
                >
                    Sort by % Change{getSortIcon("change")}
                </button>
            </div>

            <div className="overflow-x-auto">
                <table className="table-auto border-collapse border border-gray-300 w-full">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="border px-4 py-2">Symbol</th>
                            <th className="border px-4 py-2">Price</th>
                            <th className="border px-4 py-2">% Change</th>
                            <th className="border px-4 py-2">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {sortedStocks.map(({ symbol, isLoading, isError, data }) => (
                            <tr key={symbol} className="hover:bg-gray-50">
                                <td className="border px-4 py-2 font-medium">{symbol}</td>
                                <td className="border px-4 py-2">
                                    {isLoading ? (
                                        <div className="flex items-center">
                                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500 mr-2"></div>
                                            Loading...
                                        </div>
                                    ) : isError ? (
                                        <span className="text-red-500">Unable to load</span>
                                    ) : (
                                        data?.current !== undefined ? `$${data.current.toFixed(2)}` : "N/A"
                                    )}
                                </td>
                                <td className={`border px-4 py-2 ${
                                    data?.changePercent !== undefined
                                        ? data.changePercent >= 0
                                            ? "text-green-600 font-semibold"
                                            : "text-red-600 font-semibold"
                                        : ""
                                }`}>
                                    {isLoading ? (
                                        <div className="flex items-center">
                                            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500 mr-2"></div>
                                            Loading...
                                        </div>
                                    ) : isError ? (
                                        <span className="text-red-500">Failed</span>
                                    ) : (
                                        data?.changePercent !== undefined ? 
                                            `${data.changePercent >= 0 ? '+' : ''}${data.changePercent.toFixed(2)}%` : "N/A"
                                    )}
                                </td>
                                <td className="border px-4 py-2">
                                    <button
                                        onClick={() => removeStock(symbol)}
                                        className="bg-red-500 text-white px-3 py-1 text-sm rounded hover:bg-red-600 transition-colors"
                                    >
                                        Remove
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default StockTable;