import { Eye, Wallet } from "lucide-react";
import AccountStatusBadge from "./AccountStatusBadge";
import {
     ACCOUNT_TYPE_CONFIG,
     formatCurrency,
     formatDate,
} from "../userAccounts.config";

const AccountsTable = ({ accounts = [], onViewDetails }) => {
     if (!accounts.length) {
          return (
               <div className="bg-white border border-gray-200 rounded-xl p-10 text-center">
                    <Wallet size={35} className="mx-auto text-gray-400 mb-3" />

                    <h3 className="text-base font-semibold text-gray-800">
                         No Accounts Found
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                         This user does not have any accounts yet.
                    </p>
               </div>
          );
     }

     return (
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
               <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                         <thead className="bg-gray-50 text-gray-600">
                              <tr>
                                   <th className="px-5 py-4 font-semibold">Account Number</th>
                                   <th className="px-5 py-4 font-semibold">Account Type</th>
                                   <th className="px-5 py-4 font-semibold">Balance</th>
                                   <th className="px-5 py-4 font-semibold">Status</th>
                                   <th className="px-5 py-4 font-semibold">Created</th>
                                   <th className="px-5 py-4 font-semibold text-center">Action</th>
                              </tr>
                         </thead>

                         <tbody className="divide-y divide-gray-100">
                              {accounts.map((account) => (
                                   <tr
                                        key={account._id}
                                        className="hover:bg-gray-50 transition-colors"
                                   >
                                        <td className="px-5 py-4 font-medium text-gray-800">
                                             {account.accountNumber || "N/A"}
                                        </td>

                                        <td className="px-5 py-4 text-gray-600">
                                             {ACCOUNT_TYPE_CONFIG[account.accountType] ||
                                                  account.accountType ||
                                                  "N/A"}
                                        </td>

                                        <td className="px-5 py-4 font-semibold text-gray-800">
                                             {formatCurrency(account.balance, account.currency)}
                                        </td>

                                        <td className="px-5 py-4">
                                             <AccountStatusBadge status={account.status} />
                                        </td>

                                        <td className="px-5 py-4 text-gray-500">
                                             {formatDate(account.createdAt)}
                                        </td>

                                        <td className="px-5 py-4 text-center">
                                             <button
                                                  type="button"
                                                  onClick={() => onViewDetails(account)}
                                                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-blue-600 hover:bg-blue-50 font-medium"
                                             >
                                                  <Eye size={16} />
                                                  View
                                             </button>
                                        </td>
                                   </tr>
                              ))}
                         </tbody>
                    </table>
               </div>
          </div>
     );
};

export default AccountsTable;