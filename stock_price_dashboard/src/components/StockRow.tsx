// import { useQuery } from "@tanstack/react-query";
// import { fetchStockData } from "../services/stockService";



// const StockRow = ({ symbol }: { symbol: string }) => {
//   const { data, isLoading, isError, error } = useQuery({
//     queryKey: ["stock", symbol],
//     queryFn: () => fetchStockData(symbol),
//     staleTime: 1000 * 60 * 3,   // 3 minute cache
//     refetchInterval: 3 * 60 * 1000, // 3 minutes auto-refetch
//     retry: false,               // surfacing errors directly
//   });

//   if (isLoading) {
//     return (
//       <tr><td colSpan={3} className="text-center py-3">Loading {symbol}...</td></tr>
//     );
//   }

//   if (isError) {
//     return (
//       <tr>
//         <td colSpan={3} className="text-red-500">
//           Error: {(error as Error).message}
//         </td>
//       </tr>
//     );
//   }

//   return (
//     <tr>
//       <td>{symbol}</td>
//       <td>
//         {data?.current !== undefined ? `$${data.current.toFixed(2)}` : "N/A"}
//       </td>
//       <td className={
//         data?.changePercent !== undefined
//           ? data.changePercent >= 0
//             ? "text-green-500"
//             : "text-red-500"
//           : ""
//       }>
//         {data?.changePercent !== undefined ? `${data.changePercent.toFixed(2)}%` : "N/A"}
//       </td>
//     </tr>
//   );
// };

// export default StockRow;
