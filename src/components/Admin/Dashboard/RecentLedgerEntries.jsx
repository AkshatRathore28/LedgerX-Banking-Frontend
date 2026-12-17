
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchAdminLedgerEntries } from "../../../api/AdminLedgerApi";

const RecentLedgerEntries = () => {
     const navigate = useNavigate();

     const [ledgerEntries, setLedgerEntries] = useState([]);
     const [loading, setLoading] = useState(true);
     const [error, setError] = useState("");

     // Fetch latest 4 ledger entries from backend
     const loadRecentLedgerEntries = async () => {
          try {
               setLoading(true);
               setError("");

               const response = await fetchAdminLedgerEntries({
                    page: 1,
                    limit: 4,
                    type: "ALL",
               });

               setLedgerEntries(response?.ledgerEntries || []);
          } catch (err) {
               console.error("Failed to fetch recent ledger entries:", err);
               setError(
                    err.response?.data?.message ||
                    "Unable to load recent ledger entries."
               );
          } finally {
               setLoading(false);
          }
     };

     useEffect(() => {
          loadRecentLedgerEntries();
     }, []);

     const statusStyles = {
          COMPLETED: "bg-green-100 text-green-700",
          PENDING: "bg-yellow-100 text-yellow-700",
          FAILED: "bg-red-100 text-red-700",
          REVERSED: "bg-gray-100 text-gray-700",
     };

     const formatDate = (date) => {
          if (!date) return "—";

          return new Date(date).toLocaleDateString("en-IN", {
               day: "2-digit",
               month: "short",
               year: "numeric",
          });
     };

     const formatAmount = (amount) => {
          return Number(amount || 0).toLocaleString("en-IN", {
               style: "currency",
               currency: "INR",
               maximumFractionDigits: 2,
          });
     };

     const getTransactionId = (entry) => {
          const id = entry.transaction?._id;

          return id ? `${id.slice(-8).toUpperCase()}` : "—";
     };

     return (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 sm:p-6">
               {/* Header */}
               <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
                    <div>
                         <h2 className="text-lg font-semibold text-gray-800">
                              Recent Ledger Entries
                         </h2>

                         <p className="text-sm text-gray-500 mt-1">
                              Latest banking ledger activities
                         </p>
                    </div>

                    <button
                         onClick={() => navigate("/admin/ledger-entries")}
                         className="text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors"
                    >
                         View All →
                    </button>
               </div>

               {/* Loading */}
               {loading ? (
                    <div className="py-12 flex justify-center items-center">
                         <div className="h-8 w-8 border-4 border-blue-100 border-t-blue-600 rounded-full animate-spin" />
                    </div>
               ) : error ? (
                    /* Error */
                    <div className="py-10 text-center">
                         <p className="text-sm text-red-500">{error}</p>

                         <button
                              onClick={loadRecentLedgerEntries}
                              className="mt-3 text-sm font-medium text-blue-600 hover:underline"
                         >
                              Try Again
                         </button>
                    </div>
               ) : ledgerEntries.length === 0 ? (
                    /* Empty State */
                    <div className="py-12 text-center">
                         <p className="text-sm text-gray-500">
                              No ledger entries found.
                         </p>
                    </div>
               ) : (
                    /* Ledger Table */
                    <div className="overflow-x-auto">
                         <table className="w-full min-w-[750px]">
                              <thead>
                                   <tr className="border-b border-gray-100">
                                        <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider py-3 pr-4">
                                             Transaction ID
                                        </th>

                                        <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider py-3 px-4">
                                             Account Number
                                        </th>

                                        <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider py-3 px-4">
                                             Type
                                        </th>

                                        <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider py-3 px-4">
                                             Amount
                                        </th>

                                        <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider py-3 px-4">
                                             Date
                                        </th>

                                        <th className="text-left text-xs font-semibold text-gray-500 uppercase tracking-wider py-3 pl-4">
                                             Status
                                        </th>
                                   </tr>
                              </thead>

                              <tbody>
                                   {ledgerEntries.map((entry) => {
                                        const status = entry.transaction?.status || "—";
                                        const type = entry.type?.toUpperCase();

                                        return (
                                             <tr
                                                  key={entry._id}
                                                  className="border-b border-gray-50 last:border-0 hover:bg-gray-50/70 transition-colors"
                                             >
                                                  {/* Transaction ID */}
                                                  <td className="py-4 pr-4 text-sm font-medium text-gray-700">
                                                       {getTransactionId(entry)}
                                                  </td>

                                                  {/* Account Number */}
                                                  <td className="py-4 px-4 text-sm text-gray-600">
                                                       {entry.accountNumber
                                                            ? `•••• ${entry.accountNumber.slice(-4)}`
                                                            : "—"}
                                                  </td>

                                                  {/* Type */}
                                                  <td className="py-4 px-4">
                                                       <span
                                                            className={`text-xs font-medium px-2.5 py-1 rounded-full ${type === "CREDIT"
                                                                 ? "bg-green-100 text-green-700"
                                                                 : "bg-red-100 text-red-700"
                                                                 }`}
                                                       >
                                                            {type === "CREDIT" ? "Credit" : "Debit"}
                                                       </span>
                                                  </td>

                                                  {/* Amount */}
                                                  <td className="py-4 px-4 text-sm font-semibold text-gray-700 whitespace-nowrap">
                                                       {formatAmount(entry.amount)}
                                                  </td>

                                                  {/* Date */}
                                                  <td className="py-4 px-4 text-sm text-gray-500 whitespace-nowrap">
                                                       {formatDate(entry.createdAt)}
                                                  </td>

                                                  {/* Status */}
                                                  <td className="py-4 pl-4">
                                                       <span
                                                            className={`text-xs font-medium px-2.5 py-1 rounded-full ${statusStyles[status] ||
                                                                 "bg-gray-100 text-gray-600"
                                                                 }`}
                                                       >
                                                            {status}
                                                       </span>
                                                  </td>
                                             </tr>
                                        );
                                   })}
                              </tbody>
                         </table>
                    </div>
               )}
          </div>
     );
};

export default RecentLedgerEntries;
