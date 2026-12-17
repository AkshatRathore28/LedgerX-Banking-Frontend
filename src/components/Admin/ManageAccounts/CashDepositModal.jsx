
import { useState } from "react";
import {
     X,
     Wallet,
     UserRound,
     Hash,
     IndianRupee,
     LoaderCircle,
} from "lucide-react";

import { createCashDepositTransaction } from "../../../api/adminAccountsApi";

const formatCurrency = (amount) =>
     new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: "INR",
          maximumFractionDigits: 2,
     }).format(Number(amount || 0));

function CashDepositModal({ account, onClose, onSuccess }) {
     const [amount, setAmount] = useState("");
     const [description, setDescription] = useState(
          "Cash deposited by customer"
     );

     const [loading, setLoading] = useState(false);
     const [error, setError] = useState("");
     const [requestKey] = useState(() => crypto.randomUUID());

     if (!account) return null;

     const accountNumber =
          account.accountNumber || account.accountNo || "";

     const customerName =
          account.accountHolder ||
          account.user?.fullName ||
          account.user?.name ||
          "Customer";

     const isActive = account.status === "ACTIVE";

     const handleSubmit = async (event) => {
          event.preventDefault();
          setError("");

          const depositAmount = Number(amount);

          if (!accountNumber || !/^\d{12}$/.test(String(accountNumber))) {
               setError("Valid 12-digit account number is not available.");
               return;
          }

          if (
               !Number.isFinite(depositAmount) ||
               depositAmount <= 0 ||
               !/^\d+(\.\d{1,2})?$/.test(amount)
          ) {
               setError("Enter a valid amount with maximum 2 decimal places.");
               return;
          }

          if (description.trim().length > 250) {
               setError("Description cannot exceed 250 characters.");
               return;
          }

          try {
               setLoading(true);

               const response = await createCashDepositTransaction({
                    receiverAccount: String(accountNumber),
                    amount: depositAmount,
                    idempotencyKey: requestKey,
                    description: description.trim(),
               });

               await onSuccess?.(response);
          } catch (err) {
               setError(
                    err?.response?.data?.message ||
                    err?.message ||
                    "Cash deposit failed. Please try again."
               );
          } finally {
               setLoading(false);
          }
     };

     return (
          <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4">
               <div
                    className="absolute inset-0"
                    onClick={loading ? undefined : onClose}
               />

               <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">

                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-gray-100 px-6 py-5">
                         <div className="flex items-center gap-3">
                              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                                   <Wallet size={22} />
                              </div>

                              <div>
                                   <h2 className="text-lg font-bold text-gray-800">
                                        Deposit Cash
                                   </h2>

                                   <p className="mt-1 text-sm text-gray-500">
                                        Add cash to customer account
                                   </p>
                              </div>
                         </div>

                         <button
                              type="button"
                              onClick={onClose}
                              disabled={loading}
                              className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 disabled:opacity-50"
                         >
                              <X size={20} />
                         </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-5 p-6">

                         {/* Customer Details */}
                         <div className="rounded-xl border border-blue-100 bg-blue-50/70 p-4">
                              <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-blue-700">
                                   Customer Account
                              </p>

                              <div className="space-y-3">
                                   <div className="flex items-center gap-3">
                                        <UserRound
                                             size={17}
                                             className="text-blue-600"
                                        />

                                        <div>
                                             <p className="text-xs text-gray-500">
                                                  Account Holder
                                             </p>

                                             <p className="text-sm font-semibold text-gray-800">
                                                  {customerName}
                                             </p>
                                        </div>
                                   </div>

                                   <div className="flex items-center gap-3">
                                        <Hash
                                             size={17}
                                             className="text-blue-600"
                                        />

                                        <div>
                                             <p className="text-xs text-gray-500">
                                                  Account Number
                                             </p>

                                             <p className="text-sm font-semibold text-gray-800">
                                                  {accountNumber}
                                             </p>
                                        </div>
                                   </div>

                                   <div className="border-t border-blue-100 pt-3">
                                        <p className="text-xs text-gray-500">
                                             Current Balance
                                        </p>

                                        <p className="mt-1 text-lg font-bold text-blue-700">
                                             {formatCurrency(
                                                  account.balance ??
                                                  account.currentBalance ??
                                                  0
                                             )}
                                        </p>
                                   </div>
                              </div>
                         </div>

                         {/* Amount */}
                         <div>
                              <label
                                   htmlFor="depositAmount"
                                   className="mb-2 block text-sm font-semibold text-gray-700"
                              >
                                   Deposit Amount (INR)
                              </label>

                              <div className="relative">
                                   <IndianRupee
                                        size={18}
                                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                                   />

                                   <input
                                        id="depositAmount"
                                        type="number"
                                        min="0.01"
                                        step="0.01"
                                        value={amount}
                                        onChange={(e) =>
                                             setAmount(e.target.value)
                                        }
                                        placeholder="Enter deposit amount"
                                        disabled={loading || !isActive}
                                        className="w-full rounded-xl border border-gray-200 py-3 pl-11 pr-4 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50 disabled:bg-gray-100"
                                        required
                                   />
                              </div>
                         </div>

                         {/* Description */}
                         <div>
                              <label
                                   htmlFor="depositDescription"
                                   className="mb-2 block text-sm font-semibold text-gray-700"
                              >
                                   Description
                                   <span className="ml-1 font-normal text-gray-400">
                                        (Optional)
                                   </span>
                              </label>

                              <textarea
                                   id="depositDescription"
                                   rows={3}
                                   maxLength={250}
                                   value={description}
                                   onChange={(e) =>
                                        setDescription(e.target.value)
                                   }
                                   disabled={loading || !isActive}
                                   placeholder="Enter deposit description..."
                                   className="w-full resize-none rounded-xl border border-gray-200 px-4 py-3 text-sm text-gray-800 outline-none transition focus:border-blue-500 focus:ring-4 focus:ring-blue-50 disabled:bg-gray-100"
                              />

                              <p className="mt-1 text-right text-xs text-gray-400">
                                   {description.length}/250
                              </p>
                         </div>

                         {/* Error */}
                         {error && (
                              <div className="rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                                   {error}
                              </div>
                         )}

                         {!isActive && (
                              <div className="rounded-lg border border-amber-100 bg-amber-50 px-4 py-3 text-sm text-amber-700">
                                   Cash deposit is allowed only for ACTIVE accounts.
                              </div>
                         )}

                         {/* Actions */}
                         <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                              <button
                                   type="button"
                                   onClick={onClose}
                                   disabled={loading}
                                   className="rounded-xl border border-gray-200 px-5 py-3 text-sm font-semibold text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                              >
                                   Cancel
                              </button>

                              <button
                                   type="submit"
                                   disabled={loading || !isActive}
                                   className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                              >
                                   {loading ? (
                                        <>
                                             <LoaderCircle
                                                  size={17}
                                                  className="animate-spin"
                                             />
                                             Processing...
                                        </>
                                   ) : (
                                        <>
                                             <Wallet size={17} />
                                             Confirm Deposit
                                        </>
                                   )}
                              </button>
                         </div>
                    </form>
               </div>
          </div>
     );
}

export default CashDepositModal;
