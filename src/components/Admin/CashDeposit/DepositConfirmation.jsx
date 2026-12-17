import React from "react";
import {
     CheckCircle2,
     ReceiptText,
     ArrowRight,
     Banknote,
     CalendarDays,
     Hash,
} from "lucide-react";

function DepositConfirmation({
     transaction,
     onNewDeposit,
}) {
     if (!transaction) return null;

     const formatCurrency = (amount) => {
          return new Intl.NumberFormat("en-IN", {
               style: "currency",
               currency: transaction.currency || "INR",
               maximumFractionDigits: 2,
          }).format(Number(amount) || 0);
     };

     const formatDate = (date) => {
          if (!date) return "—";

          return new Date(date).toLocaleString("en-IN", {
               dateStyle: "medium",
               timeStyle: "short",
          });
     };

     const transactionId =
          transaction.transactionId ||
          transaction._id ||
          transaction.id ||
          "—";

     const amount = transaction.amount || 0;

     return (
          <div className="rounded-2xl border border-green-100 bg-white p-6 shadow-sm sm:p-8">
               <div className="mx-auto flex max-w-lg flex-col items-center text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-50">
                         <CheckCircle2
                              size={38}
                              className="text-green-600"
                         />
                    </div>

                    <h2 className="mt-4 text-xl font-bold text-gray-800">
                         Cash Deposited Successfully!
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                         The cash deposit transaction has been completed successfully.
                    </p>

                    <p className="mt-5 text-3xl font-bold text-green-600">
                         {formatCurrency(amount)}
                    </p>

                    <div className="mt-7 w-full rounded-xl border border-gray-100 bg-gray-50 p-5 text-left">
                         <div className="mb-4 flex items-center gap-2 border-b border-gray-200 pb-3">
                              <ReceiptText
                                   size={19}
                                   className="text-blue-600"
                              />

                              <h3 className="text-sm font-semibold text-gray-800">
                                   Transaction Receipt
                              </h3>
                         </div>

                         <div className="space-y-4">
                              <div className="flex items-start justify-between gap-3">
                                   <span className="flex items-center gap-2 text-sm text-gray-500">
                                        <Hash size={15} />
                                        Transaction ID
                                   </span>

                                   <span className="max-w-[60%] break-all text-right text-sm font-semibold text-gray-700">
                                        {transactionId}
                                   </span>
                              </div>

                              <div className="flex items-center justify-between gap-3">
                                   <span className="flex items-center gap-2 text-sm text-gray-500">
                                        <Banknote size={15} />
                                        Transaction Type
                                   </span>

                                   <span className="text-sm font-semibold text-gray-700">
                                        Cash Deposit
                                   </span>
                              </div>

                              <div className="flex items-start justify-between gap-3">
                                   <span className="flex items-center gap-2 text-sm text-gray-500">
                                        <CalendarDays size={15} />
                                        Date & Time
                                   </span>

                                   <span className="text-right text-sm font-semibold text-gray-700">
                                        {formatDate(
                                             transaction.createdAt ||
                                             transaction.transactionDate
                                        )}
                                   </span>
                              </div>

                              <div className="flex items-center justify-between gap-3 border-t border-gray-200 pt-4">
                                   <span className="text-sm font-medium text-gray-600">
                                        Status
                                   </span>

                                   <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                                        SUCCESS
                                   </span>
                              </div>
                         </div>
                    </div>

                    <button
                         type="button"
                         onClick={onNewDeposit}
                         className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                    >
                         New Cash Deposit
                         <ArrowRight size={17} />
                    </button>
               </div>
          </div>
     );
}

export default DepositConfirmation;