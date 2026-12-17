
import { useState } from "react";
import { Eye, ArrowDownLeft, ArrowUpRight } from "lucide-react";
import LedgerEntryDetails from "./LedgerEntryDetails";

const formatCurrency = (amount = 0) => {
     return new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: "INR"
     }).format(Number(amount) || 0);
};

const formatDate = (date) => {
     if (!date) return "N/A";

     return new Date(date).toLocaleString("en-IN", {
          dateStyle: "medium",
          timeStyle: "short"
     });
};

const LedgerTable = ({ entries = [] }) => {
     const [selectedEntry, setSelectedEntry] = useState(null);

     return (
          <>
               <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
                    <div className="p-5 border-b border-slate-100">
                         <h3 className="font-semibold text-slate-800">
                              Ledger Entries
                         </h3>
                         <p className="text-sm text-slate-500 mt-1">
                              Complete record of account debit and credit entries
                         </p>
                    </div>

                    {entries.length === 0 ? (
                         <div className="py-16 text-center">
                              <p className="font-medium text-slate-700">
                                   No ledger entries found
                              </p>
                              <p className="text-sm text-slate-500 mt-1">
                                   Try changing your filters or search.
                              </p>
                         </div>
                    ) : (
                         <div className="overflow-x-auto">
                              <table className="w-full min-w-[950px] text-left">
                                   <thead className="bg-slate-50 text-slate-500 text-xs uppercase">
                                        <tr>
                                             <th className="px-5 py-4">Entry ID</th>
                                             <th className="px-5 py-4">Account</th>
                                             <th className="px-5 py-4">Transaction ID</th>
                                             <th className="px-5 py-4">Date & Time</th>
                                             <th className="px-5 py-4">Type</th>
                                             <th className="px-5 py-4 text-right">Amount</th>
                                             <th className="px-5 py-4 text-center">Action</th>
                                        </tr>
                                   </thead>

                                   <tbody className="divide-y divide-slate-100">
                                        {entries.map((entry) => {
                                             const account = entry.account || {};
                                             const transaction = entry.transaction || {};
                                             const isCredit = entry.type === "CREDIT";

                                             return (
                                                  <tr
                                                       key={entry._id}
                                                       className="hover:bg-slate-50/70"
                                                  >
                                                       <td className="px-5 py-4">
                                                            <p className="text-sm font-medium text-slate-700">
                                                                 {entry._id?.slice(-8).toUpperCase()}
                                                            </p>
                                                       </td>

                                                       <td className="px-5 py-4">
                                                            <p className="text-sm font-medium text-slate-800">
                                                                 {entry.accountHolder || account.accountHolder || "N/A"}
                                                            </p>
                                                            <p className="text-xs text-slate-500 mt-1">
                                                                 {entry.accountNumber || account.accountNumber || "N/A"}
                                                            </p>
                                                       </td>

                                                       <td className="px-5 py-4">
                                                            <p className="text-sm text-slate-600">
                                                                 {transaction._id
                                                                      ? transaction._id.slice(-8).toUpperCase()
                                                                      : typeof entry.transaction === "string"
                                                                           ? entry.transaction.slice(-8).toUpperCase()
                                                                           : "N/A"}
                                                            </p>
                                                            <p className="text-xs text-slate-400 mt-1">
                                                                 {transaction.transactionType || ""}
                                                            </p>
                                                       </td>

                                                       <td className="px-5 py-4 text-sm text-slate-600">
                                                            {formatDate(entry.createdAt)}
                                                       </td>

                                                       <td className="px-5 py-4">
                                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${isCredit
                                                                 ? "bg-emerald-50 text-emerald-700"
                                                                 : "bg-rose-50 text-rose-700"
                                                                 }`}>
                                                                 {isCredit
                                                                      ? <ArrowDownLeft size={13} />
                                                                      : <ArrowUpRight size={13} />}
                                                                 {entry.type}
                                                            </span>
                                                       </td>

                                                       <td className={`px-5 py-4 text-right text-sm font-semibold ${isCredit ? "text-emerald-700" : "text-rose-700"}`}>
                                                            {isCredit ? "+" : "-"}
                                                            {formatCurrency(entry.amount)}
                                                       </td>

                                                       <td className="px-5 py-4 text-center">
                                                            <button
                                                                 onClick={() => setSelectedEntry(entry)}
                                                                 className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium text-blue-600 hover:bg-blue-50"
                                                            >
                                                                 <Eye size={16} />
                                                                 View
                                                            </button>
                                                       </td>
                                                  </tr>
                                             );
                                        })}
                                   </tbody>
                              </table>
                         </div>
                    )}
               </div>

               {selectedEntry && (
                    <LedgerEntryDetails
                         entry={selectedEntry}
                         onClose={() => setSelectedEntry(null)}
                    />
               )}
          </>
     );
};

export default LedgerTable;
