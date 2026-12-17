
import { X, ArrowDownLeft, ArrowUpRight } from "lucide-react";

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

const LedgerEntryDetails = ({ entry, onClose }) => {
     if (!entry) return null;

     const account = entry.account || {};
     const transaction = entry.transaction || {};
     const isCredit = entry.type === "CREDIT";

     const details = [
          ["Ledger Entry ID", entry._id],
          ["Transaction ID", transaction._id || entry.transaction],
          ["Account Holder", entry.accountHolder || account.accountHolder],
          ["Account Number", entry.accountNumber || account.accountNumber],
          ["Account Category", account.accountCategory],
          ["Transaction Type", transaction.transactionType],
          ["Description", transaction.description],
          ["Performed By", transaction.performedBy?.name],
          ["Entry Date", formatDate(entry.createdAt)]
     ];

     return (
          <div className="fixed inset-0 z-50 bg-slate-900/40 flex items-center justify-center p-4">
               <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl max-h-[90vh] overflow-y-auto">
                    <div className="flex justify-between items-center p-5 border-b border-slate-100">
                         <div>
                              <h2 className="text-lg font-bold text-slate-800">
                                   Ledger Entry Details
                              </h2>
                              <p className="text-sm text-slate-500 mt-1">
                                   Complete transaction information
                              </p>
                         </div>

                         <button
                              onClick={onClose}
                              className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"
                         >
                              <X size={20} />
                         </button>
                    </div>

                    <div className="p-5">
                         <div className={`rounded-xl p-5 ${isCredit ? "bg-emerald-50" : "bg-rose-50"}`}>
                              <div className="flex items-center gap-3">
                                   <div className={`p-3 rounded-xl ${isCredit ? "bg-emerald-100 text-emerald-600" : "bg-rose-100 text-rose-600"}`}>
                                        {isCredit ? <ArrowDownLeft /> : <ArrowUpRight />}
                                   </div>

                                   <div>
                                        <p className="text-sm text-slate-500">
                                             {entry.type} Entry
                                        </p>

                                        <h3 className={`text-2xl font-bold ${isCredit ? "text-emerald-700" : "text-rose-700"}`}>
                                             {formatCurrency(entry.amount)}
                                        </h3>
                                   </div>
                              </div>
                         </div>

                         <h3 className="font-semibold text-slate-800 mt-6 mb-3">
                              Entry Information
                         </h3>

                         <div className="divide-y divide-slate-100">
                              {details.map(([label, value]) => (
                                   <div
                                        key={label}
                                        className="grid grid-cols-1 sm:grid-cols-2 gap-1 py-3"
                                   >
                                        <p className="text-sm text-slate-500">
                                             {label}
                                        </p>

                                        <p className="text-sm font-medium text-slate-800 break-all">
                                             {value || "N/A"}
                                        </p>
                                   </div>
                              ))}
                         </div>
                    </div>

                    <div className="p-5 border-t border-slate-100 flex justify-end">
                         <button
                              onClick={onClose}
                              className="px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700"
                         >
                              Close
                         </button>
                    </div>
               </div>
          </div>
     );
};

export default LedgerEntryDetails;
