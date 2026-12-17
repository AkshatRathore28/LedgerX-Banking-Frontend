
import { X, ReceiptText } from "lucide-react";

import TransactionStatusBadge from "../TransactionsTable/TransactionStatusBadge";
import TransactionTypeBadge from "../TransactionsTable/TransactionTypeBadge";
import TransactionInfo from "./TransactionInfo";

const TransactionDetails = ({ transaction, onClose }) => {
     if (!transaction) return null;

     return (
          <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
               <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
                    <div className="flex items-center gap-3">
                         <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
                              <ReceiptText size={20} />
                         </div>

                         <div>
                              <h3 className="font-semibold text-gray-800">
                                   Transaction Details
                              </h3>

                              <p className="text-xs text-gray-400">
                                   Complete transaction information
                              </p>
                         </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                         <TransactionTypeBadge
                              direction={transaction.direction}
                         />

                         <TransactionStatusBadge
                              status={transaction.status}
                         />

                         <button
                              type="button"
                              onClick={onClose}
                              aria-label="Close transaction details"
                              className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                         >
                              <X size={18} />
                         </button>
                    </div>
               </div>

               <div className="p-5">
                    <TransactionInfo transaction={transaction} />
               </div>
          </section>
     );
};

export default TransactionDetails;
