
import React, { useEffect, useState } from "react";
import { fetchOverviewAnalytics } from "../../../api/adminDashboardApi";

const OverviewAnalytics = () => {
     const [chartData, setChartData] = useState([]);
     const [selectedPeriod, setSelectedPeriod] = useState("6months");
     const [loading, setLoading] = useState(true);
     const [error, setError] = useState("");

     // Fetch analytics according to selected period
     const loadAnalytics = async (period) => {
          try {
               setLoading(true);
               setError("");

               const response = await fetchOverviewAnalytics(period);

               if (response?.success && Array.isArray(response.months)) {
                    setChartData(response.months);
               } else {
                    setChartData([]);
                    setError("Unable to load analytics data.");
               }
          } catch (err) {
               console.error("Overview analytics error:", err);

               setError(
                    err.response?.data?.message ||
                    "Failed to load overview analytics."
               );
          } finally {
               setLoading(false);
          }
     };

     useEffect(() => {
          loadAnalytics(selectedPeriod);
     }, [selectedPeriod]);

     const width = 700;
     const height = 260;
     const left = 42;
     const right = 15;
     const top = 15;
     const bottom = 35;

     const chartWidth = width - left - right;
     const chartHeight = height - top - bottom;

     // Dynamic Y-axis
     const highestValue = Math.max(
          0,
          ...chartData.map((item) =>
               Math.max(item.users || 0, item.accounts || 0)
          )
     );

     const yAxisMax = Math.max(5, Math.ceil(highestValue / 5) * 5);

     const yAxisSteps = Array.from(
          { length: 6 },
          (_, index) => (yAxisMax / 5) * index
     );

     const getX = (index) => {
          if (chartData.length <= 1) {
               return left + chartWidth / 2;
          }

          return left + (index / (chartData.length - 1)) * chartWidth;
     };

     const getY = (value) =>
          top + chartHeight - ((value || 0) / yAxisMax) * chartHeight;

     const createPath = (key) =>
          chartData
               .map((item, index) => {
                    const command = index === 0 ? "M" : "L";
                    return `${command} ${getX(index)} ${getY(item[key])}`;
               })
               .join(" ");

     const periodOptions = [
          { label: "This Month", value: "thisMonth" },
          { label: "Last 6 Months", value: "6months" },
          { label: "Last 12 Months", value: "12months" },
          { label: "All Time", value: "allTime" }
     ];

     const selectedLabel = periodOptions.find(
          (option) => option.value === selectedPeriod
     )?.label;

     return (
          <section className="bg-white border border-[#e1e9f8]
               rounded-2xl p-5 md:p-6 shadow-sm mb-7">

               {/* Header */}
               <div className="flex flex-col sm:flex-row
                    sm:items-center sm:justify-between gap-4 mb-6">

                    <div>
                         <h2 className="text-lg font-bold text-[#102752]">
                              Overview Analytics
                         </h2>

                         <p className="text-sm text-[#64748b] mt-1">
                              Users and accounts growth over time
                         </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-5">

                         {/* Chart Legend */}
                         <div className="flex items-center gap-4">

                              <div className="flex items-center gap-2">
                                   <span className="w-3 h-3 rounded-full bg-blue-500" />
                                   <span className="text-xs font-medium text-[#64748b]">
                                        Users
                                   </span>
                              </div>

                              <div className="flex items-center gap-2">
                                   <span className="w-3 h-3 rounded-full bg-green-500" />
                                   <span className="text-xs font-medium text-[#64748b]">
                                        Accounts
                                   </span>
                              </div>



                              {/* Period Dropdown */}
                              <select
                                   value={selectedPeriod}
                                   onChange={(e) => setSelectedPeriod(e.target.value)}
                                   className="border border-[#dce5f2] rounded-lg
                                   px-3 py-2 text-sm text-[#334155]
                                   bg-white outline-none cursor-pointer
                                   focus:border-blue-400 focus:ring-2
                                   focus:ring-blue-100"
                              >
                                   {periodOptions.map((option) => (
                                        <option
                                             key={option.value}
                                             value={option.value}
                                        >
                                             {option.label}
                                        </option>
                                   ))}
                              </select>
                         </div>
                    </div>
               </div>

               {/* Loading */}
               {loading && (
                    <div className="h-[260px] flex items-center justify-center">
                         <p className="text-sm text-[#64748b]">
                              Loading analytics...
                         </p>
                    </div>
               )}

               {/* Error */}
               {!loading && error && (
                    <div className="h-[260px] flex flex-col items-center justify-center gap-3">
                         <p className="text-sm text-red-500 text-center">
                              {error}
                         </p>

                         <button
                              onClick={() => loadAnalytics(selectedPeriod)}
                              className="px-4 py-2 text-sm font-medium
                                   text-blue-600 bg-blue-50 rounded-lg
                                   hover:bg-blue-100 transition"
                         >
                              Try Again
                         </button>
                    </div>
               )}

               {/* Empty State */}
               {!loading && !error && chartData.length === 0 && (
                    <div className="h-[260px] flex items-center justify-center">
                         <p className="text-sm text-[#94a3b8]">
                              No analytics data available yet.
                         </p>
                    </div>
               )}

               {/* Chart */}
               {!loading && !error && chartData.length > 0 && (
                    <>
                         <div className="w-full overflow-hidden">
                              <svg
                                   viewBox={`0 0 ${width} ${height}`}
                                   className="w-full h-auto"
                                   preserveAspectRatio="none"
                              >

                                   {/* Grid Lines and Y-axis Labels */}
                                   {yAxisSteps.map((value, index) => (
                                        <g key={index}>
                                             <line
                                                  x1={left}
                                                  y1={getY(value)}
                                                  x2={width - right}
                                                  y2={getY(value)}
                                                  stroke="#e8eef8"
                                                  strokeDasharray="4 4"
                                             />

                                             <text
                                                  x={left - 10}
                                                  y={getY(value) + 4}
                                                  textAnchor="end"
                                                  fontSize="11"
                                                  fill="#94a3b8"
                                             >
                                                  {Math.round(value)}
                                             </text>
                                        </g>
                                   ))}

                                   {/* Users Line */}
                                   <path
                                        d={createPath("users")}
                                        fill="none"
                                        stroke="#3b82f6"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                   />

                                   {/* Accounts Line */}
                                   <path
                                        d={createPath("accounts")}
                                        fill="none"
                                        stroke="#22c55e"
                                        strokeWidth="3"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                   />

                                   {/* Users Points */}
                                   {chartData.map((item, index) => (
                                        <circle
                                             key={`users-${index}`}
                                             cx={getX(index)}
                                             cy={getY(item.users)}
                                             r="4"
                                             fill="#ffffff"
                                             stroke="#3b82f6"
                                             strokeWidth="2.5"
                                        />
                                   ))}

                                   {/* Accounts Points */}
                                   {chartData.map((item, index) => (
                                        <circle
                                             key={`accounts-${index}`}
                                             cx={getX(index)}
                                             cy={getY(item.accounts)}
                                             r="4"
                                             fill="#ffffff"
                                             stroke="#22c55e"
                                             strokeWidth="2.5"
                                        />
                                   ))}

                                   {/* Month Labels */}
                                   {chartData.map((item, index) => (
                                        <text
                                             key={item.month}
                                             x={getX(index)}
                                             y={height - 8}
                                             textAnchor="middle"
                                             fontSize="11"
                                             fill="#94a3b8"
                                        >
                                             {item.label || item.month}
                                        </text>
                                   ))}

                              </svg>
                         </div>

                         <p className="text-xs text-[#94a3b8] mt-3">
                              {selectedLabel} · Users and accounts growth
                         </p>
                    </>
               )}

          </section>
     );
};

export default OverviewAnalytics;
