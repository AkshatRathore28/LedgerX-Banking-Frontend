
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import useFetchTransactions from "../../hooks/fetchTransactions";

const RecentTransactions = ({ accountDetails = [] }) => {

     // Selected Account ID
     const [selectedAccountId, setSelectedAccountId] = useState("");


     // Automatically select first available account
     useEffect(() => {

          if (accountDetails.length > 0) {

               setSelectedAccountId((previousId) => {

                    const accountExists = accountDetails.some(
                         (item) => item.account?._id === previousId
                    );

                    return accountExists
                         ? previousId
                         : accountDetails[0].account?._id || "";
               });

          } else {
               setSelectedAccountId("");
          }

     }, [accountDetails]);


     // Fetch selected account transactions
     const {
          recentTransactions,
          recentTransactionsLoading,
          recentTransactionsError
     } = useFetchTransactions(selectedAccountId);


     console.log("Account Details:", accountDetails);
     console.log("Selected Account ID:", selectedAccountId);
     console.log("Recent Transactions:", recentTransactions);


     // Transaction type styling
     const getTypeStyle = (type) => {
          console.log(type);

          switch (type?.toLowerCase()) {

               case "transfer":
                    return "bg-green-100 text-green-600";

               case "card payment":
                    return "bg-red-100 text-red-500";

               case "debit":
                    return "bg-red-100 text-red-500";

               case "credit":
                    return "bg-blue-100 text-blue-600";

               case "bill payment":
                    return "bg-purple-100 text-purple-600";

               default:
                    return "bg-gray-100 text-gray-600";
          }
     };


     // Transaction status styling
     const getStatusStyle = (status) => {

          switch (status?.toLowerCase()) {

               case "completed":
                    return "bg-green-100 text-green-600";

               case "pending":
                    return "bg-yellow-100 text-yellow-600";

               case "failed":
                    return "bg-red-100 text-red-600";

               default:
                    return "bg-gray-100 text-gray-600";
          }
     };


     // Format date and time
     const formatDate = (date) => {

          if (!date) {
               return { date: "-", time: "" };
          }

          const transactionDate = new Date(date);

          if (isNaN(transactionDate.getTime())) {
               return { date: "-", time: "" };
          }

          return {
               date: transactionDate.toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric"
               }),

               time: transactionDate.toLocaleTimeString("en-IN", {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true
               })
          };
     };


     // Format transaction data
     const formattedTransactions = recentTransactions.map((transaction) => {

          const type =
               transaction.transactionType ||
               transaction.type ||
               "Transaction";

          const amount = Number(transaction.amount || 0);

          const isCredit =
               transaction.isCredit ??
               (type.toLowerCase() === "credit");

          const transactionDate = formatDate(
               transaction.createdAt ||
               transaction.transactionDate ||
               transaction.date
          );

          return {
               id: transaction._id,
               date: transactionDate.date,
               time: transactionDate.time,

               description:
                    transaction.description ||
                    transaction.remarks ||
                    transaction.receiverName ||
                    transaction.senderName ||
                    "Bank Transaction",

               type,
               amount,
               isCredit,

               status: transaction.status || "Pending"
          };

     });


     return (

          <div className="w-full h-full p-5">

               {/* Header */}
               <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">

                    <div>
                         <h2 className="text-lg font-bold text-gray-800">
                              Recent Transactions
                         </h2>

                         <p className="text-xs text-gray-400 mt-1">
                              Your latest account activities
                         </p>
                    </div>


                    <div className="flex flex-wrap items-center gap-3">

                         {/* Account Dropdown */}
                         {accountDetails.length > 0 && (

                              <select
                                   value={selectedAccountId}
                                   onChange={(e) =>
                                        setSelectedAccountId(e.target.value)
                                   }
                                   className="max-w-full px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 cursor-pointer"
                              >

                                   {accountDetails.map((item) => (

                                        <option
                                             key={item.account._id}
                                             value={item.account._id}
                                        >
                                             {item.account.accountType || "Bank Account"}
                                             {" - "}
                                             {item.account.accountNumber || "Account"}
                                        </option>

                                   ))}

                              </select>

                         )}


                         {/* View All */}
                         <Link
                              to="/transactions"
                              className="flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-800 transition whitespace-nowrap"
                         >
                              View All
                              <ArrowRight size={17} />
                         </Link>

                    </div>

               </div>


               {/* No Account */}
               {!accountDetails.length ? (

                    <div className="flex flex-col items-center justify-center py-12 text-center">

                         <p className="text-gray-600 font-semibold">
                              No Bank Account Found
                         </p>

                         <p className="text-sm text-gray-400 mt-1">
                              Create a bank account to view transactions.
                         </p>

                    </div>

               ) : recentTransactionsLoading ? (

                    /* Loading State */
                    <div className="flex items-center justify-center py-12 gap-3">

                         <div className="w-5 h-5 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>

                         <p className="text-sm font-medium text-blue-600">
                              Loading transactions...
                         </p>

                    </div>

               ) : recentTransactionsError ? (

                    /* Error State */
                    <div className="text-center py-12">

                         <p className="text-sm font-medium text-red-500">
                              {recentTransactionsError}
                         </p>

                    </div>

               ) : formattedTransactions.length === 0 ? (

                    /* Empty State */
                    <div className="flex flex-col items-center justify-center py-12 text-center">

                         <p className="text-gray-600 font-semibold">
                              No Transactions Found
                         </p>

                         <p className="text-sm text-gray-400 mt-1">
                              This account doesn't have any transactions yet.
                         </p>

                    </div>

               ) : (

                    /* Transactions Table */
                    <div className="w-full overflow-x-auto">

                         <table className="w-full min-w-[700px] text-left">

                              {/* Table Header */}
                              <thead>
                                   <tr className="text-sm text-gray-500 bg-gray-50">

                                        <th className="py-3 px-3 font-semibold rounded-l-lg">
                                             Date
                                        </th>

                                        <th className="py-3 px-3 font-semibold">
                                             Description
                                        </th>

                                        <th className="py-3 px-3 font-semibold">
                                             Type
                                        </th>

                                        <th className="py-3 px-3 font-semibold">
                                             Amount
                                        </th>

                                        <th className="py-3 px-3 font-semibold rounded-r-lg">
                                             Status
                                        </th>

                                   </tr>
                              </thead>


                              {/* Table Body */}
                              <tbody>

                                   {formattedTransactions.slice(0, 5).map((transaction) => (

                                        <tr
                                             key={transaction.id}
                                             className="border-b border-gray-100 last:border-none hover:bg-gray-50/70 transition"
                                        >

                                             {/* Date */}
                                             <td className="py-4 px-3 whitespace-nowrap">

                                                  <p className="text-sm font-medium text-gray-700">
                                                       {transaction.date}
                                                  </p>

                                                  <p className="text-xs text-gray-400 mt-1">
                                                       {transaction.time}
                                                  </p>

                                             </td>


                                             {/* Description */}
                                             <td className="py-4 px-3 whitespace-nowrap">

                                                  <p className="text-sm font-semibold text-gray-700">
                                                       {transaction.description}
                                                  </p>

                                             </td>


                                             {/* Type */}
                                             <td className="py-4 px-3 whitespace-nowrap">

                                                  <span
                                                       className={`inline-block px-3 py-1.5 rounded-lg text-xs font-semibold ${getTypeStyle(transaction.type)}`}
                                                  >
                                                       {transaction.type}
                                                  </span>

                                             </td>


                                             {/* Amount */}
                                             <td className="py-4 px-3 whitespace-nowrap">

                                                  <p className={`text-sm font-bold ${transaction.isCredit
                                                       ? "text-green-600"
                                                       : "text-gray-800"
                                                       }`}>

                                                       {transaction.isCredit ? "+" : "-"} ₹{" "}

                                                       {transaction.amount.toLocaleString("en-IN", {
                                                            minimumFractionDigits: 2,
                                                            maximumFractionDigits: 2
                                                       })}

                                                  </p>

                                             </td>


                                             {/* Status */}
                                             <td className="py-4 px-3 whitespace-nowrap">

                                                  <span
                                                       className={`inline-block px-3 py-1.5 rounded-lg text-xs font-semibold ${getStatusStyle(transaction.status)}`}
                                                  >
                                                       {transaction.status}
                                                  </span>

                                             </td>

                                        </tr>

                                   ))}

                              </tbody>

                         </table>

                    </div>

               )}

          </div>

     );

};

export default RecentTransactions;
