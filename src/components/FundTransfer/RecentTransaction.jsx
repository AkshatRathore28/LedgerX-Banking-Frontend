
import React from "react";
import {
     ArrowDownLeft,
     ArrowUpRight,
     ArrowRight
} from "lucide-react";
import { Link } from "react-router-dom";
import useFetchTransactions from "../../hooks/fetchTransactions";

const RecentTransaction = ({ selectedAccount, refreshKey }) => {

     // Fetch transactions of selected account
     const {
          recentTransactions,
          recentTransactionsLoading,
          recentTransactionsError
     } = useFetchTransactions(selectedAccount);

     console.log("Recent Transactions : ", recentTransactions);
     // Format date
     const formatDate = (date) => {

          if (!date) return "-";

          const transactionDate = new Date(date);

          if (isNaN(transactionDate.getTime())) return "-";

          return transactionDate.toLocaleDateString("en-IN", {
               day: "2-digit",
               month: "short",
               year: "numeric"
          });
     };


     // Format transaction data
     const transactions = recentTransactions.map((transaction) => {

          const type = (
               transaction.type ||
               transaction.transactionType ||
               ""
          ).toUpperCase();

          const isCredit = type === "CREDIT";

          return {
               id: transaction._id,

               name: isCredit
                    ? transaction.senderAccountHolder || "Unknown Sender"
                    : transaction.receiverAccountHolder || "Unknown Receiver",

               date: formatDate(
                    transaction.createdAt ||
                    transaction.transactionDate ||
                    transaction.date
               ),

               amount: Math.abs(Number(transaction.amount || 0)),

               type: isCredit ? "Credit" : "Debit",

               isCredit
          };
     });


     return (

          <div className="bg-white rounded-2xl border border-gray-100 p-5 h-full">

               {/* Heading */}
               <div className="flex justify-between items-center mb-5">

                    <div>
                         <h1 className="text-lg font-bold text-slate-800">
                              Recent Transactions
                         </h1>

                         <p className="text-xs text-gray-400 mt-1">
                              Your latest account activity
                         </p>
                    </div>

                    <span className="text-xs font-medium bg-blue-50 text-blue-600 px-3 py-1.5 rounded-lg">
                         Recent
                    </span>

               </div>


               {/* No Account */}
               {!selectedAccount ? (

                    <div className="py-10 text-center">
                         <p className="text-sm font-semibold text-gray-600">
                              No Account Selected
                         </p>
                    </div>

               ) : recentTransactionsLoading ? (

                    /* Loading State */
                    <div className="flex justify-center items-center py-10 gap-3">

                         <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>

                         <p className="text-sm text-blue-600 font-medium">
                              Loading transactions...
                         </p>

                    </div>

               ) : recentTransactionsError ? (

                    /* Error State */
                    <div className="py-10 text-center">
                         <p className="text-sm text-red-500">
                              {recentTransactionsError}
                         </p>
                    </div>

               ) : transactions.length === 0 ? (

                    /* Empty State */
                    <div className="py-10 text-center">

                         <p className="text-sm font-semibold text-gray-600">
                              No Transactions Found
                         </p>

                         <p className="text-xs text-gray-400 mt-1">
                              Your account has no recent transactions.
                         </p>

                    </div>

               ) : (

                    /* Transactions */
                    <div className="flex flex-col">

                         {transactions.slice(0, 5).map((transaction) => {

                              const isCredit = transaction.isCredit;

                              return (

                                   <div
                                        key={transaction.id}
                                        className="flex items-center justify-between py-4 border-b border-gray-100 last:border-0"
                                   >

                                        {/* Left Section */}
                                        <div className="flex items-center gap-3 min-w-0">

                                             {/* Icon */}
                                             <div
                                                  className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center ${isCredit
                                                       ? "bg-emerald-50 text-emerald-600"
                                                       : "bg-rose-50 text-rose-500"
                                                       }`}
                                             >
                                                  {isCredit ? (
                                                       <ArrowDownLeft size={20} />
                                                  ) : (
                                                       <ArrowUpRight size={20} />
                                                  )}
                                             </div>


                                             {/* Details */}
                                             <div className="min-w-0">

                                                  <h2 className="text-sm font-semibold text-slate-800 truncate">
                                                       {transaction.name}
                                                  </h2>

                                                  <p className="text-xs text-gray-400 mt-1">
                                                       {transaction.date}
                                                  </p>

                                             </div>

                                        </div>


                                        {/* Amount */}
                                        <div className="text-right shrink-0 ml-2">

                                             <h2
                                                  className={`text-sm font-bold ${isCredit
                                                       ? "text-emerald-600"
                                                       : "text-slate-800"
                                                       }`}
                                             >
                                                  {isCredit ? "+" : "-"} ₹{" "}

                                                  {transaction.amount.toLocaleString(
                                                       "en-IN",
                                                       {
                                                            minimumFractionDigits: 2,
                                                            maximumFractionDigits: 2
                                                       }
                                                  )}

                                             </h2>

                                             <p className="text-[11px] text-gray-400 mt-1 capitalize">
                                                  {transaction.type}
                                             </p>

                                        </div>

                                   </div>

                              );

                         })}

                    </div>

               )}


               {/* View All */}
               <Link
                    to="/transactions"
                    className="w-full flex items-center justify-center gap-2 mt-4 py-2.5 rounded-xl text-sm font-semibold text-blue-600 bg-blue-50 hover:bg-blue-100 transition"
               >
                    View All Transactions
                    <ArrowRight size={16} />
               </Link>

          </div>

     );

};

export default RecentTransaction;
