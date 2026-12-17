
import {
     Eye,
     ChevronLeft,
     ChevronRight,
     Wallet,
     UserRound,
} from "lucide-react";

import AccountStatusBadge from "./AccountStatusBadge";

const formatCurrency = (amount) => {
     return new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: "INR",
          maximumFractionDigits: 2,
     }).format(Number(amount || 0));
};

function AccountsTable({
     accounts = [],
     loading = false,
     pagination = {},
     onPageChange,
     onViewAccount,
}) {
     const currentPage = pagination.page || 1;
     const totalPages = pagination.totalPages || 1;
     const totalRecords = pagination.total || 0;

     const getAccountHolder = (account) => {
          const user = account.user || {};

          return (
               account.accountHolder ||
               user.fullName ||
               user.name ||
               "Customer"
          );
     };

     const getEmail = (account) => {
          return account.user?.email || account.email || "—";
     };

     const getAccountNumber = (account) => {
          return account.accountNumber || account.accountNo || "—";
     };

     const getBalance = (account) => {
          return account.balance ?? account.currentBalance ?? 0;
     };

     const startRecord =
          accounts.length > 0 ? (currentPage - 1) * (pagination.limit || 10) + 1 : 0;

     const endRecord = Math.min(
          (currentPage - 1) * (pagination.limit || 10) + accounts.length,
          totalRecords
     );

     return (
          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
               {/* Table Header */}
               <div className="flex flex-col gap-1 border-b border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                         <h2 className="font-bold text-gray-800">
                              Customer Accounts
                         </h2>

                         <p className="mt-1 text-sm text-gray-500">
                              Manage and monitor customer bank accounts.
                         </p>
                    </div>

                    <span className="text-sm font-medium text-gray-500">
                         {totalRecords.toLocaleString("en-IN")} accounts found
                    </span>
               </div>

               {/* Table */}
               <div className="overflow-x-auto">
                    <table className="w-full min-w-[850px] text-left">
                         <thead className="bg-gray-50 text-xs uppercase tracking-wide text-gray-500">
                              <tr>
                                   <th className="px-5 py-4 font-semibold">
                                        Account Holder
                                   </th>

                                   <th className="px-5 py-4 font-semibold">
                                        Account Number
                                   </th>

                                   <th className="px-5 py-4 font-semibold">
                                        Account Type
                                   </th>

                                   <th className="px-5 py-4 font-semibold">
                                        Balance
                                   </th>

                                   <th className="px-5 py-4 font-semibold">
                                        Status
                                   </th>

                                   <th className="px-5 py-4 text-center font-semibold">
                                        Action
                                   </th>
                              </tr>
                         </thead>

                         <tbody className="divide-y divide-gray-100">
                              {loading ? (
                                   <tr>
                                        <td colSpan="6" className="px-5 py-14 text-center">
                                             <div className="flex flex-col items-center gap-2">
                                                  <div className="h-7 w-7 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />

                                                  <p className="text-sm text-gray-500">
                                                       Loading accounts...
                                                  </p>
                                             </div>
                                        </td>
                                   </tr>
                              ) : accounts.length === 0 ? (
                                   <tr>
                                        <td colSpan="6" className="px-5 py-14 text-center">
                                             <div className="flex flex-col items-center">
                                                  <Wallet size={32} className="mb-3 text-gray-300" />

                                                  <p className="font-semibold text-gray-600">
                                                       No accounts found
                                                  </p>

                                                  <p className="mt-1 text-sm text-gray-400">
                                                       Try changing your search or filters.
                                                  </p>
                                             </div>
                                        </td>
                                   </tr>
                              ) : (
                                   accounts.map((account) => {
                                        const user = account.user || {};
                                        const accountId = account._id || account.id;

                                        return (
                                             <tr
                                                  key={accountId}
                                                  className="transition hover:bg-blue-50/40"
                                             >
                                                  {/* Account Holder */}
                                                  <td className="px-5 py-4">
                                                       <div className="flex items-center gap-3">
                                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                                                                 <UserRound size={19} />
                                                            </div>

                                                            <div className="min-w-0">
                                                                 <p className="truncate font-semibold text-gray-800">
                                                                      {getAccountHolder(account)}
                                                                 </p>

                                                                 <p className="mt-1 truncate text-xs text-gray-500">
                                                                      {getEmail(account)}
                                                                 </p>
                                                            </div>
                                                       </div>
                                                  </td>

                                                  {/* Account Number */}
                                                  <td className="px-5 py-4">
                                                       <p className="text-sm font-medium text-gray-700">
                                                            {getAccountNumber(account)}
                                                       </p>
                                                  </td>

                                                  {/* Account Type */}
                                                  <td className="px-5 py-4">
                                                       <span className="rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold text-blue-700">
                                                            {account.accountType || "—"}
                                                       </span>
                                                  </td>

                                                  {/* Balance */}
                                                  <td className="px-5 py-4">
                                                       <p className="text-sm font-semibold text-gray-800">
                                                            {formatCurrency(getBalance(account))}
                                                       </p>
                                                  </td>

                                                  {/* Status */}
                                                  <td className="px-5 py-4">
                                                       <AccountStatusBadge status={account.status} />
                                                  </td>

                                                  {/* Action */}
                                                  <td className="px-5 py-4 text-center">
                                                       <button
                                                            type="button"
                                                            onClick={() => onViewAccount(accountId)}
                                                            className="inline-flex items-center gap-2 rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:bg-blue-100"
                                                       >
                                                            <Eye size={15} />
                                                            View
                                                       </button>
                                                  </td>
                                             </tr>
                                        );
                                   })
                              )}
                         </tbody>
                    </table>
               </div>

               {/* Pagination */}
               <div className="flex flex-col gap-3 border-t border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-sm text-gray-500">
                         Showing{" "}
                         <span className="font-semibold text-gray-700">
                              {startRecord}-{endRecord}
                         </span>{" "}
                         of{" "}
                         <span className="font-semibold text-gray-700">
                              {totalRecords}
                         </span>{" "}
                         accounts
                    </p>

                    <div className="flex items-center justify-between gap-3 sm:justify-end">
                         <button
                              type="button"
                              disabled={currentPage <= 1 || loading}
                              onClick={() => onPageChange(currentPage - 1)}
                              className="rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                         >
                              <ChevronLeft size={17} />
                         </button>

                         <span className="text-sm text-gray-600">
                              Page{" "}
                              <span className="font-semibold text-gray-800">
                                   {currentPage}
                              </span>{" "}
                              of{" "}
                              <span className="font-semibold text-gray-800">
                                   {totalPages}
                              </span>
                         </span>

                         <button
                              type="button"
                              disabled={currentPage >= totalPages || loading}
                              onClick={() => onPageChange(currentPage + 1)}
                              className="rounded-lg border border-gray-200 p-2 text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                         >
                              <ChevronRight size={17} />
                         </button>
                    </div>
               </div>
          </div>
     );
}

export default AccountsTable;
