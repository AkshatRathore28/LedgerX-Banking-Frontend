
import { CreditCard, Wallet } from "lucide-react";

const accountStatusStyles = {
     ACTIVE: "bg-green-50 text-green-700",
     FROZEN: "bg-amber-50 text-amber-700",
     BLOCKED: "bg-red-50 text-red-700",
     CLOSED: "bg-gray-100 text-gray-600",
     PENDING: "bg-blue-50 text-blue-700",
};

const UserAccountSummary = ({ accounts = [] }) => {
     const totalAccounts = accounts.length;

     const activeAccounts = accounts.filter(
          (account) => account.status === "ACTIVE"
     ).length;

     const formatBalance = (account) => {
          const balance = Number(account.balance ?? 0);

          return new Intl.NumberFormat("en-IN", {
               style: "currency",
               currency: account.currency || "INR",
               maximumFractionDigits: 2,
          }).format(Number.isFinite(balance) ? balance : 0);
     };

     return (
          <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
               <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                         <h3 className="text-sm font-semibold text-gray-800">
                              Account Summary
                         </h3>

                         <p className="mt-1 text-xs text-gray-500">
                              Accounts associated with this user
                         </p>
                    </div>

                    <div className="flex gap-3">
                         <div className="rounded-lg bg-blue-50 px-3 py-2">
                              <p className="text-xs text-blue-600">Total Accounts</p>
                              <p className="mt-1 text-lg font-semibold text-blue-700">
                                   {totalAccounts}
                              </p>
                         </div>

                         <div className="rounded-lg bg-green-50 px-3 py-2">
                              <p className="text-xs text-green-600">Active</p>
                              <p className="mt-1 text-lg font-semibold text-green-700">
                                   {activeAccounts}
                              </p>
                         </div>
                    </div>
               </div>

               {accounts.length === 0 ? (
                    <div className="rounded-lg border border-dashed border-gray-200 py-8 text-center">
                         <Wallet
                              size={28}
                              className="mx-auto mb-2 text-gray-300"
                         />
                         <p className="text-sm font-medium text-gray-600">
                              No accounts found
                         </p>
                         <p className="mt-1 text-xs text-gray-400">
                              This user has not created any accounts yet.
                         </p>
                    </div>
               ) : (
                    <div className="space-y-3">
                         {accounts.map((account) => (
                              <div
                                   key={account._id}
                                   className="flex flex-col gap-3 rounded-lg border border-gray-100 p-4 sm:flex-row sm:items-center sm:justify-between"
                              >
                                   <div className="flex min-w-0 items-center gap-3">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
                                             <CreditCard size={19} />
                                        </div>

                                        <div className="min-w-0">
                                             <p className="text-sm font-semibold text-gray-800">
                                                  {account.accountType || "Account"}
                                             </p>

                                             <p className="mt-1 break-all text-xs text-gray-500">
                                                  A/C: {account.accountNumber || "N/A"}
                                             </p>
                                        </div>
                                   </div>

                                   <div className="flex items-center justify-between gap-4 sm:justify-end">
                                        <div className="sm:text-right">
                                             <p className="text-xs text-gray-400">
                                                  Available Balance
                                             </p>

                                             <p className="mt-1 text-sm font-semibold text-gray-800">
                                                  {formatBalance(account)}
                                             </p>
                                        </div>

                                        <span
                                             className={`rounded-full px-3 py-1 text-xs font-medium ${accountStatusStyles[account.status] ||
                                                  "bg-gray-100 text-gray-600"
                                                  }`}
                                        >
                                             {account.status || "UNKNOWN"}
                                        </span>
                                   </div>
                              </div>
                         ))}
                    </div>
               )}
          </section>
     );
};

export default UserAccountSummary;
