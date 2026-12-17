
import React, { useEffect, useState } from "react";
import { fetchDashboardStats } from "../../../api/adminDashboardApi";

const statsConfig = [
     {
          title: "Total Users",
          key: "totalUsers",
          description: "Registered customers",
          icon: "ri-group-line",
          iconBg: "bg-blue-100",
          iconColor: "text-blue-600",
     },
     {
          title: "Active Accounts",
          key: "activeAccounts",
          description: "Currently active accounts",
          icon: "ri-bank-card-line",
          iconBg: "bg-green-100",
          iconColor: "text-green-600",
     },
     {
          title: "Pending Requests",
          key: "pendingRequests",
          description: "Awaiting approval",
          icon: "ri-time-line",
          iconBg: "bg-orange-100",
          iconColor: "text-orange-600",
     },
     {
          title: "Approved Today",
          key: "approvedToday",
          description: "Requests approved today",
          icon: "ri-checkbox-circle-line",
          iconBg: "bg-purple-100",
          iconColor: "text-purple-600",
     },
];

const StatsCards = () => {
     const [stats, setStats] = useState({});
     const [loading, setLoading] = useState(true);
     const [error, setError] = useState("");

     const loadDashboardStats = async () => {
          try {
               setLoading(true);
               setError("");

               const response = await fetchDashboardStats();

               if (response.success) {
                    setStats(response.stats || {});
               } else {
                    throw new Error(
                         response.message || "Failed to fetch dashboard statistics."
                    );
               }
          } catch (err) {
               console.error("Dashboard stats error:", err);

               setError(
                    err.response?.data?.message ||
                    err.message ||
                    "Unable to load dashboard statistics."
               );
          } finally {
               setLoading(false);
          }
     };

     useEffect(() => {
          loadDashboardStats();
     }, []);

     return (
          <section className="mb-7">

               {error && (
                    <div className="mb-4 flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3">
                         <p className="text-sm text-red-600">{error}</p>

                         <button
                              onClick={loadDashboardStats}
                              className="shrink-0 text-sm font-semibold text-red-700 hover:underline"
                         >
                              Retry
                         </button>
                    </div>
               )}

               <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

                    {statsConfig.map((item) => (
                         <div
                              key={item.key}
                              className="rounded-2xl border border-[#e1e9f8] bg-white p-5 shadow-sm transition-shadow duration-200 hover:shadow-md"
                         >
                              <div className="flex items-center justify-between">

                                   <div>
                                        <p className="text-sm font-medium text-[#64748b]">
                                             {item.title}
                                        </p>

                                        <h2 className="mt-3 text-3xl font-bold text-[#102752]">
                                             {loading
                                                  ? "..."
                                                  : error
                                                       ? "--"
                                                       : (stats[item.key] ?? 0).toLocaleString("en-IN")}
                                        </h2>

                                        <p className="mt-2 text-xs text-[#94a3b8]">
                                             {item.description}
                                        </p>
                                   </div>

                                   <div
                                        className={`flex h-12 w-12 items-center justify-center rounded-xl ${item.iconBg} ${item.iconColor}`}
                                   >
                                        <i className={`${item.icon} text-2xl`} />
                                   </div>

                              </div>
                         </div>
                    ))}

               </div>
          </section>
     );
};

export default StatsCards;
