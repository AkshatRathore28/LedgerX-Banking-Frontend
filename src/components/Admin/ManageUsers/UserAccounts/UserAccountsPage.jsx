import { useCallback, useEffect, useState } from "react";
import { RefreshCw, AlertCircle } from "lucide-react";
import AxioxInstance from "../../../../api/AxioxInstance";

import AccountsTable from "./AccountsTable/AccountTable";
import AccountDetails from "./AccountDetails/AccountDetails";
import UserAccountsSkeleton from "./UserAccountsSkeleton";

const UserAccountsPage = ({ userId }) => {
     const [accounts, setAccounts] = useState([]);
     const [user, setUser] = useState(null);

     const [selectedAccount, setSelectedAccount] = useState(null);

     const [loading, setLoading] = useState(true);
     const [error, setError] = useState("");

     const [refreshCount, setRefreshCount] = useState(0);

     const fetchAccounts = useCallback(async (signal) => {
          if (!userId) {
               setAccounts([]);
               setUser(null);
               setError("User ID is missing.");
               setLoading(false);
               return;
          }

          try {
               setLoading(true);
               setError("");

               const response = await AxioxInstance.get(
                    `/admin/users/${userId}/accounts`,
                    { signal }
               );

               const data = response.data;

               setAccounts(data.accounts || []);
               setUser(data.user || null);
          } catch (err) {
               if (err.code === "ERR_CANCELED") return;

               setError(
                    err.response?.data?.message ||
                    "Unable to fetch user accounts."
               );
          } finally {
               if (!signal?.aborted) {
                    setLoading(false);
               }
          }
     }, [userId]);

     useEffect(() => {
          const controller = new AbortController();

          fetchAccounts(controller.signal);

          return () => controller.abort();
     }, [fetchAccounts, refreshCount]);

     useEffect(() => {
          setSelectedAccount(null);
     }, [userId]);

     return (
          <div className="space-y-5">
               <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                         <h2 className="text-xl font-bold text-gray-800">
                              User Accounts
                         </h2>

                         <p className="text-sm text-gray-500 mt-1">
                              {user?.name
                                   ? `Accounts belonging to ${user.name}`
                                   : "View and manage user's accounts."}
                         </p>
                    </div>

                    <button
                         type="button"
                         onClick={() => setRefreshCount((prev) => prev + 1)}
                         disabled={loading}
                         className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-lg border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                    >
                         <RefreshCw
                              size={16}
                              className={loading ? "animate-spin" : ""}
                         />
                         Refresh
                    </button>
               </div>

               {loading ? (
                    <UserAccountsSkeleton />
               ) : error ? (
                    <div className="bg-red-50 border border-red-200 rounded-xl p-5 flex items-start gap-3">
                         <AlertCircle
                              size={20}
                              className="text-red-600 mt-0.5"
                         />

                         <div>
                              <p className="font-semibold text-red-700">
                                   Failed to load accounts
                              </p>

                              <p className="text-sm text-red-600 mt-1">
                                   {error}
                              </p>

                              <button
                                   type="button"
                                   onClick={() => setRefreshCount((prev) => prev + 1)}
                                   className="text-sm font-semibold text-red-700 underline mt-3"
                              >
                                   Try again
                              </button>
                         </div>
                    </div>
               ) : (
                    <>
                         <AccountsTable
                              accounts={accounts}
                              onViewDetails={setSelectedAccount}
                         />

                         {selectedAccount && (
                              <AccountDetails
                                   account={selectedAccount}
                                   onClose={() => setSelectedAccount(null)}
                              />
                         )}
                    </>
               )}
          </div>
     );
};

export default UserAccountsPage;