
import { useCallback, useEffect, useState } from "react";
import { RefreshCw } from "lucide-react";

import AxioxInstance from "../../../../api/AxioxInstance";

import UserDetailsSkeleton from "./UserDetailsSkeleton";
import UserProfile from "./UserProfile/UserProfile";
import UserContact from "./UserContact/UserContact";
import UserAccountSummary from "./UserAccountSummary/UserAccountSummary";

const UserDetailsPage = ({ userId }) => {
     const [user, setUser] = useState(null);
     const [accounts, setAccounts] = useState([]);
     const [loading, setLoading] = useState(true);
     const [error, setError] = useState("");

     const fetchUserDetails = useCallback(async () => {
          if (!userId) return;

          try {
               setLoading(true);
               setError("");

               const response = await AxioxInstance.get(
                    `/admin/users/${userId}`
               );

               const result = response.data?.data;

               if (!result?.user) {
                    throw new Error("User details not found.");
               }

               setUser(result.user);
               setAccounts(
                    Array.isArray(result.accounts) ? result.accounts : []
               );
          } catch (err) {
               setError(
                    err.response?.data?.message ||
                    err.message ||
                    "Failed to fetch user details."
               );
          } finally {
               setLoading(false);
          }
     }, [userId]);

     useEffect(() => {
          fetchUserDetails();
     }, [fetchUserDetails]);

     if (loading) {
          return <UserDetailsSkeleton />;
     }

     if (error) {
          return (
               <div className="rounded-xl border border-red-200 bg-red-50 p-5">
                    <p className="text-sm text-red-600">{error}</p>

                    <button
                         onClick={fetchUserDetails}
                         className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-red-700 hover:text-red-900"
                    >
                         <RefreshCw size={15} />
                         Try Again
                    </button>
               </div>
          );
     }

     if (!user) return null;

     return (
          <div className="space-y-5">
               <UserProfile user={user} />

               <UserContact user={user} />

               <UserAccountSummary accounts={accounts} />
          </div>
     );
};

export default UserDetailsPage;
