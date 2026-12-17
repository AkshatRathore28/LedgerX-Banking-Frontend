import React from "react";
import { Banknote, Wallet } from "lucide-react";

function CashDepositHeader() {
     return (
          <div className="mb-6">
               <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                         <div className="mb-2 flex items-center gap-2">
                              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                                   <Banknote size={21} />
                              </div>

                              <span className="text-sm font-medium text-blue-600">
                                   Banking Operations
                              </span>
                         </div>

                         <h1 className="text-2xl font-bold tracking-tight text-gray-800 sm:text-3xl">
                              Cash Deposit
                         </h1>

                         <p className="mt-1 text-sm text-gray-500">
                              Deposit cash into a customer's active bank account.
                         </p>
                    </div>

                    <div className="flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3">
                         <Wallet size={19} className="text-blue-600" />

                         <div>
                              <p className="text-xs text-gray-500">
                                   Transaction Type
                              </p>
                              <p className="text-sm font-semibold text-gray-700">
                                   Cash Deposit
                              </p>
                         </div>
                    </div>
               </div>
          </div>
     );
}

export default CashDepositHeader;