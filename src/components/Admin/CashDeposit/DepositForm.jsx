
import React from "react";
import {
     Banknote,
     Wallet,
     ArrowUpRight,
     FileText,
     IndianRupee,
} from "lucide-react";

function DepositForm({
     account,
     amount,
     setAmount,
     description,
     setDescription,
     onSubmit,
     loading = false,
}) {
     if (!account) return null;

     const currentBalance = Number(
          account.balance ?? account.currentBalance ?? 0
     );

     const depositAmount = Number(amount) || 0;

     const updatedBalance = currentBalance + depositAmount;

     const isActive = account.status === "ACTIVE";

     const isValidAmount =
          amount.trim() !== "" &&
          Number.isFinite(depositAmount) &&
          depositAmount > 0 &&
          /^\d+(\.\d{1,2})?$/.test(amount);

     const formatCurrency = (value) => {
          return new Intl.NumberFormat("en-IN", {
               style: "currency",
               currency: account.currency || "INR",
               maximumFractionDigits: 2,
          }).format(value);
     };

     const handleSubmit = (e) => {
          e.preventDefault();

          if (!isActive || !isValidAmount || loading) return;

          onSubmit?.();
     };

     return (
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
               <div className="mb-6">
                    <h2 className="text-lg font-semibold text-gray-800">
                         Deposit Information
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                         Enter the cash amount you want to deposit into this account.
                    </p>
               </div>

               <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                         <div>
                              <label className="mb-2 block text-sm font-medium text-gray-700">
                                   Deposit Amount
                              </label>

                              <div className="relative">
                                   <IndianRupee
                                        size={18}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                   />

                                   <input
                                        type="number"
                                        min="0.01"
                                        step="0.01"
                                        value={amount}
                                        onChange={(e) =>
                                             setAmount(e.target.value)
                                        }
                                        placeholder="Enter deposit amount"
                                        className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
                                   />
                              </div>

                              <p className="mt-2 text-xs text-gray-400">
                                   Enter an amount greater than zero. Maximum two decimal places.
                              </p>
                         </div>

                         <div>
                              <label className="mb-2 block text-sm font-medium text-gray-700">
                                   Deposit Description
                                   <span className="ml-1 font-normal text-gray-400">
                                        (Optional)
                                   </span>
                              </label>

                              <div className="relative">
                                   <FileText
                                        size={18}
                                        className="absolute left-4 top-4 text-gray-400"
                                   />

                                   <textarea
                                        rows="3"
                                        maxLength={250}
                                        value={description}
                                        onChange={(e) =>
                                             setDescription(e.target.value)
                                        }
                                        placeholder="Enter deposit remarks..."
                                        className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
                                   />
                              </div>

                              <p className="mt-2 text-right text-xs text-gray-400">
                                   {description.length}/250 characters
                              </p>
                         </div>
                    </div>

                    <div className="mt-6 rounded-xl border border-gray-100 bg-gray-50 p-4">
                         <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                              <div>
                                   <p className="text-xs text-gray-500">
                                        Current Balance
                                   </p>

                                   <p className="mt-1 text-base font-semibold text-gray-700">
                                        {formatCurrency(currentBalance)}
                                   </p>
                              </div>

                              <div>
                                   <p className="text-xs text-gray-500">
                                        Deposit Amount
                                   </p>

                                   <p className="mt-1 flex items-center gap-1 text-base font-semibold text-green-600">
                                        <ArrowUpRight size={17} />
                                        {formatCurrency(depositAmount)}
                                   </p>
                              </div>

                              <div>
                                   <p className="text-xs text-gray-500">
                                        Updated Balance
                                   </p>

                                   <p className="mt-1 text-base font-bold text-blue-600">
                                        {formatCurrency(updatedBalance)}
                                   </p>
                              </div>
                         </div>
                    </div>

                    {!isActive && (
                         <div className="mt-4 rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-600">
                              Cash deposit is not allowed for this account because its status is {account.status}.
                         </div>
                    )}

                    <div className="mt-6 flex justify-end">
                         <button
                              type="submit"
                              disabled={!isActive || !isValidAmount || loading}
                              className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
                         >
                              <Banknote size={18} />
                              {loading ? "Processing Deposit..." : "Confirm Cash Deposit"}
                         </button>
                    </div>
               </form>
          </div>
     );
}

export default DepositForm;
