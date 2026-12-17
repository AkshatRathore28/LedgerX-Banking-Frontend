
import { ArrowDownLeft, ArrowUpRight, Eye } from "lucide-react";

import TransactionStatusBadge from "./TransactionStatusBadge";
import TransactionTypeBadge from "./TransactionTypeBadge";

import {
     formatTransactionAmount,
     formatTransactionDate,
     formatTransactionTime,
     getAccountNumber,
} from "../userTransactions.config";

const TransactionsTable = ({
     transactions = [],
     selectedTransactionId,
     onSelectTransaction,
}) => {
     if (!transactions.length) {
          return (
               <div className="rounded-2xl border border-gray-100 bg-white px-6 py-12 text-center">
                    <ArrowDownLeft
                         className="mx-auto mb-3 text-gray-300"
                         size={36}
                    />

                    <h3 className="font-semibold text-gray-700">
                         No transactions found
                    </h3>

                    <p className="mt-1 text-sm text-gray-400">
                         No transactions are available for the selected filters.
                    </p>
               </div>
          );
     }

     return (
          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
               <div className="overflow-x-auto">
                    <table className="w-full min-w-[1000px] text-left">
                         <thead className="bg-gray-50">
                              <tr className="text-xs uppercase tracking-wide text-gray-500">
                                   <th className="px-5 py-4 font-semibold">
                                        Transaction
                                   </th>

                                   <th className="px-5 py-4 font-semibold">
                                        Direction
                                   </th>

                                   <th className="px-5 py-4 font-semibold">
                                        Amount
                                   </th>

                                   <th className="px-5 py-4 font-semibold">
                                        Sender Account
                                   </th>

                                   <th className="px-5 py-4 font-semibold">
                                        Receiver Account
                                   </th>

                                   <th className="px-5 py-4 font-semibold">
                                        Date
                                   </th>

                                   <th className="px-5 py-4 font-semibold">
                                        Status
                                   </th>

                                   <th className="px-5 py-4 text-right font-semibold">
                                        Action
                                   </th>
                              </tr>
                         </thead>

                         <tbody className="divide-y divide-gray-100">
                              {transactions.map((transaction) => {
                                   const isCredit =
                                        transaction.direction === "CREDIT";

                                   return (
                                        <tr
                                             key={transaction._id}
                                             className={`transition hover:bg-blue-50/40 ${selectedTransactionId === transaction._id
                                                       ? "bg-blue-50/60"
                                                       : ""
                                                  }`}
                                        >
                                             <td className="px-5 py-4">
                                                  <div className="flex items-center gap-3">
                                                       <div
                                                            className={`flex h-10 w-10 items-center justify-center rounded-xl ${isCredit
                                                                      ? "bg-green-50 text-green-600"
                                                                      : "bg-red-50 text-red-600"
                                                                 }`}
                                                       >
                                                            {isCredit ? (
                                                                 <ArrowDownLeft size={19} />
                                                            ) : (
                                                                 <ArrowUpRight size={19} />
                                                            )}
                                                       </div>

                                                       <div>
                                                            <p className="font-semibold text-gray-800">
                                                                 Fund Transfer
                                                            </p>

                                                            <p className="text-xs text-gray-400">
                                                                 ID: {transaction._id?.slice(-8) || "N/A"}
                                                            </p>
                                                       </div>
                                                  </div>
                                             </td>

                                             <td className="px-5 py-4">
                                                  <TransactionTypeBadge
                                                       direction={transaction.direction}
                                                  />
                                             </td>

                                             <td className="px-5 py-4">
                                                  <p
                                                       className={`font-semibold ${isCredit
                                                                 ? "text-green-600"
                                                                 : "text-red-600"
                                                            }`}
                                                  >
                                                       {isCredit ? "+" : "-"}
                                                       {formatTransactionAmount(
                                                            transaction.amount,
                                                            transaction.currency
                                                       )}
                                                  </p>
                                             </td>

                                             <td className="px-5 py-4 font-mono text-sm text-gray-600">
                                                  {getAccountNumber(
                                                       transaction.senderAccount
                                                  )}
                                             </td>

                                             <td className="px-5 py-4 font-mono text-sm text-gray-600">
                                                  {getAccountNumber(
                                                       transaction.receiverAccount
                                                  )}
                                             </td>

                                             <td className="px-5 py-4">
                                                  <p className="text-sm text-gray-700">
                                                       {formatTransactionDate(
                                                            transaction.createdAt
                                                       )}
                                                  </p>

                                                  <p className="text-xs text-gray-400">
                                                       {formatTransactionTime(
                                                            transaction.createdAt
                                                       )}
                                                  </p>
                                             </td>

                                             <td className="px-5 py-4">
                                                  <TransactionStatusBadge
                                                       status={transaction.status}
                                                  />
                                             </td>

                                             <td className="px-5 py-4 text-right">
                                                  <button
                                                       type="button"
                                                       onClick={() =>
                                                            onSelectTransaction(transaction)
                                                       }
                                                       className="inline-flex items-center gap-2 rounded-lg border border-blue-100 px-3 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-50"
                                                  >
                                                       <Eye size={15} />
                                                       Details
                                                  </button>
                                             </td>
                                        </tr>
                                   );
                              })}
                         </tbody>
                    </table>
               </div>
          </div>
     );
};

export default TransactionsTable;
