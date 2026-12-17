
import React from "react";
import { Search, RotateCcw } from "lucide-react";

function AccountSearch({
     accountNumber,
     setAccountNumber,
     onSearch,
     loading = false,
}) {
     const handleSubmit = (e) => {
          e.preventDefault();

          if (!accountNumber.trim() || loading) return;

          onSearch?.();
     };

     const handleReset = () => {
          setAccountNumber("");
     };

     return (
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
               <div className="mb-5">
                    <h2 className="text-lg font-semibold text-gray-800">
                         Find Customer Account
                    </h2>

                    <p className="mt-1 text-sm text-gray-500">
                         Enter the customer's account number to continue with cash deposit.
                    </p>
               </div>

               <form onSubmit={handleSubmit}>
                    <label className="mb-2 block text-sm font-medium text-gray-700">
                         Account Number
                    </label>

                    <div className="flex flex-col gap-3 sm:flex-row">
                         <div className="relative flex-1">
                              <Search
                                   size={18}
                                   className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                              />

                              <input
                                   type="text"
                                   inputMode="numeric"
                                   maxLength={12}
                                   value={accountNumber}
                                   onChange={(e) =>
                                        setAccountNumber(
                                             e.target.value.replace(/\D/g, "").slice(0, 12)
                                        )
                                   }
                                   placeholder="Enter 12-digit account number"
                                   className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-11 pr-4 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-blue-400 focus:bg-white focus:ring-4 focus:ring-blue-50"
                              />
                         </div>

                         <div className="flex gap-2">
                              <button
                                   type="submit"
                                   disabled={accountNumber.length !== 12 || loading}
                                   className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none"
                              >
                                   <Search size={17} />
                                   {loading ? "Searching..." : "Search Account"}
                              </button>

                              <button
                                   type="button"
                                   onClick={handleReset}
                                   disabled={loading}
                                   title="Clear account number"
                                   className="flex items-center justify-center rounded-xl border border-gray-200 px-4 py-3 text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                              >
                                   <RotateCcw size={17} />
                              </button>
                         </div>
                    </div>

                    <p className="mt-2 text-xs text-gray-400">
                         Enter exactly 12 digits to search for an account.
                    </p>
               </form>
          </div>
     );
}

export default AccountSearch;
