
import React, { useEffect, useState } from "react";
import "remixicon/fonts/remixicon.css";
import SideBar from "../SideBar/SideBar";
import AxioxInstance from "../../api/AxioxInstance";
import useUserAccountsDetails from "../../hooks/getUserAccountsDetails";

// Page Heading
function TransactionHeading() {
     return (
          <div className="mb-6">
               <h1 className="text-2xl font-bold text-slate-800">
                    Transaction History
               </h1>
               <p className="text-sm text-gray-500 mt-1">
                    View and manage all your banking transactions.
               </p>
          </div>
     );
}

// Filters
function TransactionFilters({
     accountDetails,
     selectedAccount,
     setSelectedAccount,
     fromDate,
     setFromDate,
     toDate,
     setToDate,
     type,
     setType,
     status,
     setStatus,
     search,
     setSearch,
     clearFilters,
}) {
     return (
          <div className="flex flex-col gap-3 mb-5">
               {/* Account Selection */}
               <div className="flex flex-col sm:flex-row gap-2">
                    <select
                         value={selectedAccount}
                         onChange={(e) => setSelectedAccount(e.target.value)}
                         className="w-full sm:w-auto border border-gray-200 bg-white rounded-xl px-4 py-3 text-sm text-gray-600 outline-none focus:border-blue-500 cursor-pointer"
                    >
                         <option value="">Select Account</option>

                         {console.log(accountDetails)}
                         {accountDetails.map((item) => (
                              <option
                                   key={item._id}
                                   value={item._id}
                              >
                                   {item.accountType} - {item.accountNumber}
                              </option>
                         ))}
                    </select>
               </div>

               <div className="flex flex-col xl:flex-row gap-3">
                    {/* Date Range */}
                    <div className="flex flex-col sm:flex-row gap-2">
                         <input
                              type="date"
                              value={fromDate}
                              onChange={(e) => setFromDate(e.target.value)}
                              className="w-full sm:w-auto border border-gray-200 bg-white rounded-xl px-3 py-3 text-sm text-gray-600 outline-none focus:border-blue-500 cursor-pointer"
                         />

                         <input
                              type="date"
                              value={toDate}
                              onChange={(e) => setToDate(e.target.value)}
                              className="w-full sm:w-auto border border-gray-200 bg-white rounded-xl px-3 py-3 text-sm text-gray-600 outline-none focus:border-blue-500 cursor-pointer"
                         />
                    </div>

                    {/* Transaction Type */}
                    <select
                         value={type}
                         onChange={(e) => setType(e.target.value)}
                         className="border border-gray-200 bg-white rounded-xl px-4 py-3 text-sm text-gray-600 outline-none focus:border-blue-500 cursor-pointer"
                    >
                         <option value="All Types">All Types</option>
                         <option value="DEBIT">Debit</option>
                         <option value="CREDIT">Credit</option>
                    </select>

                    {/* Status */}
                    <select
                         value={status}
                         onChange={(e) => setStatus(e.target.value)}
                         className="border border-gray-200 bg-white rounded-xl px-4 py-3 text-sm text-gray-600 outline-none focus:border-blue-500 cursor-pointer"
                    >
                         <option value="All Statuses">All Statuses</option>
                         <option value="COMPLETED">Completed</option>
                         <option value="PENDING">Pending</option>
                         <option value="FAILED">Failed</option>
                         <option value="REVERSED">Reversed</option>
                    </select>

                    {/* Clear Filters */}
                    <button
                         type="button"
                         onClick={clearFilters}
                         className="border border-gray-200 bg-white rounded-xl px-4 py-3 text-sm text-gray-600 hover:bg-gray-50 transition cursor-pointer"
                    >
                         Clear Filters
                    </button>

                    {/* Search */}
                    <div className="relative flex-1 xl:ml-auto xl:max-w-xs">
                         <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg"></i>

                         <input
                              type="text"
                              value={search}
                              onChange={(e) => setSearch(e.target.value)}
                              placeholder="Search transactions..."
                              className="w-full border border-gray-200 bg-white rounded-xl pl-11 pr-4 py-3 text-sm outline-none focus:border-blue-500"
                         />
                    </div>
               </div>
          </div>
     );
}

// Transaction Type Badge
function TypeBadge({ type }) {
     const styles = {
          DEBIT: "bg-rose-50 text-rose-600",
          CREDIT: "bg-blue-50 text-blue-600",
     };

     return (
          <span
               className={`inline-block px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${styles[type] || "bg-gray-100 text-gray-600"
                    }`}
          >
               {type === "DEBIT" ? "Debit" : type === "CREDIT" ? "Credit" : type}
          </span>
     );
}

// Status Badge
function StatusBadge({ status }) {
     const styles = {
          COMPLETED: "bg-emerald-100 text-emerald-600",
          PENDING: "bg-amber-100 text-amber-600",
          FAILED: "bg-rose-100 text-rose-600",
          REVERSED: "bg-purple-100 text-purple-600",
     };

     const labels = {
          COMPLETED: "Completed",
          PENDING: "Pending",
          FAILED: "Failed",
          REVERSED: "Reversed",
     };

     return (
          <span
               className={`inline-block px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap ${styles[status] || "bg-gray-100 text-gray-600"
                    }`}
          >
               {labels[status] || status}
          </span>
     );
}

// Date Formatter
const formatDate = (date) => {
     if (!date) return "-";

     return new Date(date).toLocaleDateString("en-GB", {
          day: "2-digit",
          month: "short",
          year: "numeric",
     });
};

const formatTime = (date) => {
     if (!date) return "-";

     return new Date(date).toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
     });
};

// Transaction Table
function TransactionTable({
     transactions,
     loading,
     currentPage,
     totalPages,
     totalTransactions,
     setCurrentPage,
}) {
     return (
          <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden">
               <div className="overflow-x-auto">
                    <table className="w-full min-w-[750px] text-left">
                         <thead className="bg-slate-50 border-b border-gray-100">
                              <tr>
                                   {[
                                        "Date & Time",
                                        "Transaction ID",
                                        "Type",
                                        "Amount",
                                        "Status",
                                   ].map((heading) => (
                                        <th
                                             key={heading}
                                             className="px-5 py-4 text-xs font-semibold text-gray-500 whitespace-nowrap"
                                        >
                                             {heading}
                                        </th>
                                   ))}
                              </tr>
                         </thead>

                         <tbody className="divide-y divide-gray-100">
                              {loading ? (
                                   <tr>
                                        <td colSpan="5" className="text-center py-12">
                                             <i className="ri-loader-4-line animate-spin text-3xl text-blue-500"></i>
                                             <p className="text-sm text-gray-500 mt-2">
                                                  Loading transactions...
                                             </p>
                                        </td>
                                   </tr>
                              ) : transactions.length > 0 ? (

                                   transactions.map((transaction) => (

                                        <tr
                                             key={transaction._id}
                                             className="hover:bg-slate-50/70 transition"
                                        >
                                             {/* Date */}
                                             <td className="px-5 py-5 whitespace-nowrap">
                                                  <p className="text-sm font-semibold text-slate-700">
                                                       {formatDate(transaction.createdAt)}
                                                  </p>
                                                  <p className="text-xs text-gray-400 mt-1">
                                                       {formatTime(transaction.createdAt)}
                                                  </p>
                                             </td>

                                             {/* Description */}
                                             <td className="px-5 py-5">
                                                  <p className="text-sm font-semibold text-slate-700">
                                                       {transaction.description}
                                                  </p>
                                                  <p className="text-xs text-gray-400 mt-1">
                                                       Transaction ID: {transaction._id}
                                                  </p>
                                             </td>

                                             {/* Type */}
                                             <td className="px-5 py-5">
                                                  <TypeBadge type={transaction.type} />
                                             </td>

                                             {/* Amount */}
                                             <td className="px-5 py-5 whitespace-nowrap">
                                                  <p
                                                       className={`text-sm font-bold ${transaction.type === "CREDIT"
                                                            ? "text-emerald-600"
                                                            : "text-slate-800"
                                                            }`}
                                                  >
                                                       {transaction.type === "CREDIT" ? "+" : "-"} ₹{" "}
                                                       {Number(transaction.amount).toLocaleString("en-IN", {
                                                            minimumFractionDigits: 2,
                                                            maximumFractionDigits: 2,
                                                       })}
                                                  </p>
                                             </td>

                                             {/* Status */}
                                             <td className="px-5 py-5">
                                                  <StatusBadge status={transaction.status} />
                                             </td>
                                        </tr>
                                   ))
                              ) : (
                                   <tr>
                                        <td colSpan="5" className="text-center py-12">
                                             <i className="ri-inbox-line text-4xl text-gray-300"></i>
                                             <p className="text-sm text-gray-500 mt-2">
                                                  No transactions found.
                                             </p>
                                        </td>
                                   </tr>
                              )}
                         </tbody>
                    </table>
               </div>

               {/* Table Footer */}
               <div className="px-5 py-4 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-3">
                    <p className="text-xs text-gray-500">
                         Showing {transactions.length} of {totalTransactions} transactions
                    </p>

                    {totalPages > 1 && (
                         <div className="flex items-center gap-2">
                              <button
                                   type="button"
                                   disabled={currentPage <= 1 || loading}
                                   onClick={() => setCurrentPage((prev) => prev - 1)}
                                   className="px-3 py-2 rounded-lg border border-gray-200 text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50"
                              >
                                   <i className="ri-arrow-left-s-line"></i> Previous
                              </button>

                              <span className="text-sm text-gray-600">
                                   {currentPage} / {totalPages}
                              </span>

                              <button
                                   type="button"
                                   disabled={currentPage >= totalPages || loading}
                                   onClick={() => setCurrentPage((prev) => prev + 1)}
                                   className="px-3 py-2 rounded-lg border border-gray-200 text-sm disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-50"
                              >
                                   Next <i className="ri-arrow-right-s-line"></i>
                              </button>
                         </div>
                    )}
               </div>
          </div>
     );
}

// Main Transaction Page
const TransactionsLayout = () => {
     const {
          accountDetails,

     } = useUserAccountsDetails();
     console.log("Accounts Details : ", accountDetails);
     const [selectedAccount, setSelectedAccount] = useState("");

     const [transactions, setTransactions] = useState([]);

     const [fromDate, setFromDate] = useState("");
     const [toDate, setToDate] = useState("");
     const [type, setType] = useState("All Types");
     const [status, setStatus] = useState("All Statuses");
     const [search, setSearch] = useState("");

     const [currentPage, setCurrentPage] = useState(1);
     const [totalPages, setTotalPages] = useState(1);
     const [totalTransactions, setTotalTransactions] = useState(0);

     const [loading, setLoading] = useState(false);
     const [error, setError] = useState("");

     // Select first account when account details become available
     useEffect(() => {
          if (accountDetails.length > 0 && !selectedAccount) {
               setSelectedAccount(accountDetails[0]?.account?._id || "");
          }
     }, [accountDetails, selectedAccount]);

     // Fetch transactions from backend
     useEffect(() => {
          if (!selectedAccount) {
               setTransactions([]);
               return;
          }

          const fetchTransactions = async () => {
               try {
                    setLoading(true);
                    setError("");

                    const response = await AxioxInstance.get("/transactions", {
                         params: {
                              accountId: selectedAccount,
                              fromDate: fromDate || undefined,
                              toDate: toDate || undefined,
                              type: type === "All Types" ? undefined : type,
                              status: status === "All Statuses" ? undefined : status,
                              search: search.trim() || undefined,
                              currentPage,
                              pageLimit: 10,
                         },
                    });

                    console.log("Fetched Transactions:", response.data);

                    const data = response.data;

                    // Format transactions for frontend table
                    const formattedTransactions = (data.transactions || []).map(
                         (transaction) => ({
                              ...transaction,

                              description:
                                   transaction.type === "DEBIT"
                                        ? `Transfer to ${transaction.receiverAccountHolder}`
                                        : `Received from ${transaction.senderAccountHolder}`,
                         })
                    );
                    console.log("Formatted Transactions : ", formattedTransactions);
                    setTransactions(formattedTransactions);
                    setTotalTransactions(data.totalTransactions || 0);
                    setTotalPages(data.totalPages || 1);

               } catch (err) {
                    console.error("Fetch Transactions Error:", err);

                    setTransactions([]);
                    setError(
                         err.response?.data?.message ||
                         "Unable to fetch transactions."
                    );
               } finally {
                    setLoading(false);
               }
          };

          fetchTransactions();
     }, [
          selectedAccount,
          fromDate,
          toDate,
          type,
          status,
          search,
          currentPage,
     ]);

     // Clear all filters
     const clearFilters = () => {
          setFromDate("");
          setToDate("");
          setType("All Types");
          setStatus("All Statuses");
          setSearch("");
          setCurrentPage(1);
     };

     // Reset pagination when filters/account change
     const handleAccountChange = (accountId) => {
          setSelectedAccount(accountId);
          setCurrentPage(1);
     };

     return (
          <div className="min-h-screen bg-slate-50 flex">
               {/* Sidebar */}
               <SideBar />

               {/* Main Content */}
               <div className="flex-1 min-w-0 min-h-screen p-4 md:p-6 lg:p-8">
                    <TransactionHeading />

                    {accountDetails.length > 0 ? (
                         <>
                              <TransactionFilters
                                   accountDetails={accountDetails}
                                   selectedAccount={selectedAccount}
                                   setSelectedAccount={handleAccountChange}
                                   fromDate={fromDate}
                                   setFromDate={(value) => {
                                        setFromDate(value);
                                        setCurrentPage(1);
                                   }}
                                   toDate={toDate}
                                   setToDate={(value) => {
                                        setToDate(value);
                                        setCurrentPage(1);
                                   }}
                                   type={type}
                                   setType={(value) => {
                                        setType(value);
                                        setCurrentPage(1);
                                   }}
                                   status={status}
                                   setStatus={(value) => {
                                        setStatus(value);
                                        setCurrentPage(1);
                                   }}
                                   search={search}
                                   setSearch={(value) => {
                                        setSearch(value);
                                        setCurrentPage(1);
                                   }}
                                   clearFilters={clearFilters}
                              />

                              {error && (
                                   <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600">
                                        {error}
                                   </div>
                              )}

                              <TransactionTable
                                   transactions={transactions}
                                   loading={loading}
                                   currentPage={currentPage}
                                   totalPages={totalPages}
                                   totalTransactions={totalTransactions}
                                   setCurrentPage={setCurrentPage}
                              />
                              {console.log("Transations : ", transactions)}
                         </>
                    ) : (
                         <div className="bg-white border border-gray-100 rounded-2xl p-10 text-center">
                              <i className="ri-bank-line text-4xl text-gray-300"></i>
                              <p className="text-gray-600 mt-3 font-medium">
                                   No bank account found.
                              </p>
                              <p className="text-sm text-gray-400 mt-1">
                                   Create an account to view your transaction history.
                              </p>
                         </div>
                    )}
               </div>
          </div>
     );
};

export default TransactionsLayout;
