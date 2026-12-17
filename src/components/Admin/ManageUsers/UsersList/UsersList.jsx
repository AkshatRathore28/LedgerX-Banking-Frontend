
import { useEffect, useState } from "react";

import {
     Users,
     UserCheck,
     UserX,
     UserPlus,
     RefreshCw,
} from "lucide-react";

// Axios instance
import AxioxInstance from "../../../../api/AxioxInstance";

// Child Components
import UsersFilters from "./UsersFilters";
import UsersTable from "./UsersTable";
import UsersPagination from "./UsersPagination";
import UsersListSkeleton from "./UsersListSkeleton";

// Configuration
import { USER_STATS_CONFIG } from "./usersList.config";


const UsersList = ({ onSelectUser, selectedUserId }) => {

     // ==========================================
     // USERS LIST STATES
     // ==========================================

     const [users, setUsers] = useState([]);
     const [loading, setLoading] = useState(true);
     const [error, setError] = useState("");

     const [search, setSearch] = useState("");
     const [searchQuery, setSearchQuery] = useState("");

     const [status, setStatus] = useState("ALL");
     const [page, setPage] = useState(1);
     const [limit, setLimit] = useState(10);

     const [refreshKey, setRefreshKey] = useState(0);

     const [pagination, setPagination] = useState({
          total: 0,
          page: 1,
          limit: 10,
          totalPages: 0,
     });


     // ==========================================
     // USER STATISTICS STATES
     // ==========================================

     const [stats, setStats] = useState({
          totalUsers: 0,
          activeUsers: 0,
          blockedUsers: 0,
          newUsers: 0,
     });

     const [statsLoading, setStatsLoading] = useState(true);


     // ==========================================
     // SEARCH DEBOUNCE
     // ==========================================

     useEffect(() => {

          const timer = setTimeout(() => {
               setSearchQuery(search.trim());
               setPage(1);
          }, 350);

          return () => clearTimeout(timer);

     }, [search]);


     // ==========================================
     // FETCH USERS
     // GET /api/admin/users
     // ==========================================

     useEffect(() => {

          const controller = new AbortController();

          const fetchUsers = async () => {

               try {

                    setLoading(true);
                    setError("");

                    const response = await AxioxInstance.get(
                         "/admin/users",
                         {
                              params: {
                                   search: searchQuery,
                                   status,
                                   page,
                                   limit,
                              },
                              signal: controller.signal,
                         }
                    );

                    const responseData = response.data;

                    const fetchedUsers = responseData.users || [];

                    setUsers(fetchedUsers);

                    setPagination(
                         responseData.pagination || {
                              total: 0,
                              page: 1,
                              limit,
                              totalPages: 0,
                         }
                    );

                    // Keep selected user updated when list data changes.
                    if (selectedUserId) {

                         const updatedSelectedUser = fetchedUsers.find(
                              (user) => user._id === selectedUserId
                         );

                         if (updatedSelectedUser && onSelectUser) {
                              onSelectUser(updatedSelectedUser);
                         }

                    }

               } catch (error) {

                    if (
                         error.name === "CanceledError" ||
                         error.code === "ERR_CANCELED"
                    ) {
                         return;
                    }

                    console.error("Fetch Users Error:", error);

                    setUsers([]);

                    setError(
                         error.response?.data?.message ||
                         "Unable to fetch customers. Please try again."
                    );

               } finally {

                    if (!controller.signal.aborted) {
                         setLoading(false);
                    }

               }

          };

          fetchUsers();

          return () => {
               controller.abort();
          };

     }, [
          searchQuery,
          status,
          page,
          limit,
          refreshKey,
     ]);


     // ==========================================
     // FETCH USER STATISTICS
     // GET /api/admin/users/stats
     // ==========================================

     useEffect(() => {

          const controller = new AbortController();

          const fetchUserStats = async () => {

               try {

                    setStatsLoading(true);

                    const response = await AxioxInstance.get(
                         "/admin/users/stats",
                         {
                              params: {
                                   days: 30,
                              },
                              signal: controller.signal,
                         }
                    );

                    setStats(
                         response.data.stats || {
                              totalUsers: 0,
                              activeUsers: 0,
                              blockedUsers: 0,
                              newUsers: 0,
                         }
                    );

               } catch (error) {

                    if (
                         error.name === "CanceledError" ||
                         error.code === "ERR_CANCELED"
                    ) {
                         return;
                    }

                    console.error("Fetch User Stats Error:", error);

               } finally {

                    if (!controller.signal.aborted) {
                         setStatsLoading(false);
                    }

               }

          };

          fetchUserStats();

          return () => {
               controller.abort();
          };

     }, []);


     // ==========================================
     // HANDLE STATUS FILTER
     // ==========================================

     const handleStatusChange = (newStatus) => {

          setStatus(newStatus);
          setPage(1);

     };


     // ==========================================
     // HANDLE PAGE SIZE
     // ==========================================

     const handleLimitChange = (newLimit) => {

          setLimit(newLimit);
          setPage(1);

     };


     // ==========================================
     // HANDLE REFRESH
     // ==========================================

     const handleRefresh = () => {

          setRefreshKey((previous) => previous + 1);

     };


     // ==========================================
     // STATISTICS ICONS
     // ==========================================

     const statIcons = {
          totalUsers: Users,
          activeUsers: UserCheck,
          blockedUsers: UserX,
          newUsers: UserPlus,
     };


     // ==========================================
     // UI
     // ==========================================

     return (

          <div className="space-y-6">

               {/* PAGE HEADER */}

               <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

                    <div>

                         <h2 className="text-xl font-bold text-slate-800">
                              Manage Customers
                         </h2>

                         <p className="mt-1 text-sm text-slate-500">
                              View, search and manage registered customers.
                         </p>

                    </div>

                    <button
                         type="button"
                         onClick={handleRefresh}
                         disabled={loading}
                         className="inline-flex w-fit items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-60"
                    >

                         <RefreshCw
                              size={16}
                              className={loading ? "animate-spin" : ""}
                         />

                         Refresh

                    </button>

               </div>


               {/* USER STATISTICS */}

               <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                    {USER_STATS_CONFIG.map((item) => {

                         const Icon = statIcons[item.key];

                         return (

                              <div
                                   key={item.key}
                                   className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
                              >

                                   <div className="flex items-center justify-between">

                                        <div>

                                             <p className="text-sm font-medium text-slate-500">
                                                  {item.label}
                                             </p>

                                             <p className="mt-2 text-2xl font-bold text-slate-800">

                                                  {statsLoading
                                                       ? "..."
                                                       : Number(stats[item.key] || 0).toLocaleString("en-IN")
                                                  }

                                             </p>

                                        </div>

                                        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.iconClass}`}>

                                             <Icon size={21} />

                                        </div>

                                   </div>

                                   {item.key === "newUsers" && (

                                        <p className="mt-3 text-xs text-slate-400">
                                             Registered in the last 30 days
                                        </p>

                                   )}

                              </div>

                         );

                    })}

               </div>


               {/* FILTERS */}

               <UsersFilters
                    search={search}
                    setSearch={setSearch}
                    status={status}
                    setStatus={handleStatusChange}
               />


               {/* USERS TABLE */}

               <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

                    <div className="flex flex-col gap-1 border-b border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

                         <h3 className="text-base font-semibold text-slate-800">
                              Customer Directory
                         </h3>

                         <p className="text-xs text-slate-400">
                              {pagination.total} registered customers
                         </p>

                    </div>


                    {loading ? (

                         <UsersListSkeleton
                              rows={limit > 10 ? 6 : limit}
                         />

                    ) : error ? (

                         <div className="px-5 py-12 text-center">

                              <p className="text-sm font-medium text-red-600">
                                   {error}
                              </p>

                              <button
                                   type="button"
                                   onClick={handleRefresh}
                                   className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
                              >
                                   Try Again
                              </button>

                         </div>

                    ) : (

                         <UsersTable
                              users={users}
                              onSelectUser={onSelectUser}
                              selectedUserId={selectedUserId}
                         />

                    )}


                    {/* PAGINATION */}

                    {!loading && !error && pagination.total > 0 && (

                         <UsersPagination
                              page={page}
                              totalPages={pagination.totalPages}
                              total={pagination.total}
                              limit={limit}
                              setPage={setPage}
                              setLimit={handleLimitChange}
                         />

                    )}

               </div>

          </div>

     );

};


export default UsersList;
