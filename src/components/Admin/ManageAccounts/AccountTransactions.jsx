
import {
     ArrowDownLeft,
     ArrowUpRight,
     ChevronLeft,
     ChevronRight,
     RefreshCw,
     ReceiptText,
} from "lucide-react";

const formatCurrency = (amount) => {
     return new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: "INR",
          maximumFractionDigits: 2,
     }).format(Number(amount || 0));
};

const formatDate = (date) => {
     if (!date) return "—";

     const parsedDate = new Date(date);

     if (Number.isNaN(parsedDate.getTime())) return "—";

     return parsedDate.toLocaleString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
     });
};

const getTransactionType = (transaction) => {
     const type = transaction.type || transaction.transactionType || "—";
     return String(type).replaceAll("_", " ");
};

const getTransactionStatus = (status) => {
     const styles = {
          SUCCESS: "bg-green-50 text-green-700",
          COMPLETED: "bg-green-50 text-green-700",
          PENDING: "bg-amber-50 text-amber-700",
          FAILED: "bg-red-50 text-red-700",
          REVERSED: "bg-gray-100 text-gray-600",
     };

     return (
          <span
               className={`rounded-full px-3 py-1 text-xs font-semibold ${styles[String(status || "").toUpperCase()] ||
                    "bg-gray-100 text-gray-600"
                    }`}
          >
               {status || "—"}
          </span>
     );
};

function AccountTransactions({
     transactions = [],
     loading = false,
     pagination = {},
     page = 1,
     type = "ALL",
     onTypeChange,
     onPageChange,
     onRefresh,
}) {
     const currentPage = pagination.page || page;
     const totalPages = pagination.pages || 1;
     const totalRecords = pagination.total || 0;

     return (
          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white">
               {/* Header */}
               <div className="flex flex-col gap-3 border-b border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                         <h3 className="font-bold text-gray-800">
                              Account Transactions
                         </h3>

                         <p className="mt-1 text-sm text-gray-500">
                              Transaction history of this account.
                         </p>
                    </div>

                    <button
                         type="button"
                         onClick={onRefresh}
                         disabled={loading}
                         className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                    >
                         <RefreshCw
                              size={15}
                              className={loading ? "animate-spin" : ""}
                         />
                         Refresh
                    </button>
               </div>

               {/* Filter */}
               <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
                    <div className="flex items-center gap-2">
                         {["ALL", "DEBIT", "CREDIT"].map((filter) => (
                              <button
                                   key={filter}
                                   type="button"
                                   onClick={() => onTypeChange?.(filter)}
                                   className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${type === filter
                                             ? "bg-blue-600 text-white"
                                             : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                                        }`}
                              >
                                   {filter}
                              </button>
                         ))}
                    </div>

                    <span className="text-sm text-gray-500">
                         {totalRecords.toLocaleString("en-IN")} transactions
                    </span>
               </div>

               {/* Transaction List */}
               <div className="overflow-x-auto">
                    <table className="w-full min-w-[750px] text-left">
                         <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                              <tr>
                                   <th className="px-5 py-4 font-semibold">Transaction</th>
                                   <th className="px-5 py-4 font-semibold">Reference</th>
                                   <th className="px-5 py-4 font-semibold">Date</th>
                                   <th className="px-5 py-4 font-semibold">Amount</th>
                                   <th className="px-5 py-4 font-semibold">Status</th>
                              </tr>
                         </thead>

                         <tbody className="divide-y divide-gray-100">
                              {loading ? (
                                   <tr>
                                        <td colSpan="5" className="px-5 py-12 text-center">
                                             <div className="flex flex-col items-center gap-2">
                                                  <div className="h-7 w-7 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />

                                                  <p className="text-sm text-gray-500">
                                                       Loading transactions...
                                                  </p>
                                             </div>
                                        </td>
                                   </tr>
                              ) : transactions.length === 0 ? (
                                   <tr>
                                        <td colSpan="5" className="px-5 py-12 text-center">
                                             <div className="flex flex-col items-center">
                                                  <ReceiptText
                                                       size={30}
                                                       className="mb-3 text-gray-300"
                                                  />

                                                  <p className="font-semibold text-gray-600">
                                                       No transactions found
                                                  </p>

                                                  <p className="mt-1 text-sm text-gray-400">
                                                       No transaction records are available for this filter.
                                                  </p>
                                             </div>
                                        </td>
                                   </tr>
                              ) : (
                                   transactions.map((transaction) => {
                                        const transactionId =
                                             transaction._id || transaction.id;

                                        const transactionType = String(
                                             transaction.type || transaction.transactionType || ""
                                        ).toUpperCase();

                                        const isDebit = transactionType === "DEBIT" ||
                                             transactionType.includes("DEBIT");

                                        const amount =
                                             transaction.amount ??
                                             transaction.transactionAmount ??
                                             0;

                                        return (
                                             <tr
                                                  key={transactionId}
                                                  className="transition hover:bg-blue-50/40"
                                             >
                                                  <td className="px-5 py-4">
                                                       <div className="flex items-center gap-3">
                                                            <div
                                                                 className={`flex h-9 w-9 items-center justify-center rounded-full ${isDebit
                                                                           ? "bg-red-50 text-red-600"
                                                                           : "bg-green-50 text-green-600"
                                                                      }`}
                                                            >
                                                                 {isDebit ? (
                                                                      <ArrowUpRight size={18} />
                                                                 ) : (
                                                                      <ArrowDownLeft size={18} />
                                                                 )}
                                                            </div>

                                                            <div>
                                                                 <p className="text-sm font-semibold text-gray-800">
                                                                      {getTransactionType(transaction)}
                                                                 </p>

                                                                 <p className="mt-1 text-xs text-gray-500">
                                                                      {transaction.description || "—"}
                                                                 </p>
                                                            </div>
                                                       </div>
                                                  </td>

                                                  <td className="px-5 py-4 text-sm text-gray-600">
                                                       {transaction.referenceId ||
                                                            transaction.transactionId ||
                                                            transactionId ||
                                                            "—"}
                                                  </td>

                                                  <td className="px-5 py-4 text-sm text-gray-600">
                                                       {formatDate(
                                                            transaction.createdAt || transaction.date
                                                       )}
                                                  </td>

                                                  <td className="px-5 py-4">
                                                       <span
                                                            className={`text-sm font-semibold ${isDebit ? "text-red-600" : "text-green-600"
                                                                 }`}
                                                       >
                                                            {isDebit ? "-" : "+"}
                                                            {formatCurrency(amount)}
                                                       </span>
                                                  </td>

                                                  <td className="px-5 py-4">
                                                       {getTransactionStatus(transaction.status)}
                                                  </td>
                                             </tr>
                                        );
                                   })
                              )}
                         </tbody>
                    </table>
               </div>

               {/* Pagination */}
               <div className="flex flex-col gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-gray-500">
                         Page {currentPage} of {totalPages}
                    </p>

                    <div className="flex items-center gap-3">
                         <button
                              type="button"
                              disabled={currentPage <= 1 || loading}
                              onClick={() => onPageChange?.(currentPage - 1)}
                              className="rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                         >
                              <ChevronLeft size={17} />
                         </button>

                         <button
                              type="button"
                              disabled={currentPage >= totalPages || loading}
                              onClick={() => onPageChange?.(currentPage + 1)}
                              className="rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                         >
                              <ChevronRight size={17} />
                         </button>
                    </div>
               </div>
          </div>
     );
}

export default AccountTransactions;
