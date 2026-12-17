import { useCallback, useEffect, useMemo, useState } from "react";
import { FileText, RefreshCw } from "lucide-react";

import AdminSidebar from "../SideBar/AdminSideBar";
import AdminNavbar from "../Nav Bar/AdminNavBar";

import AxiosInstance from "../../../api/AxioxInstance";

import AccountRequestTable from "./AccountRequestTable";
import AccountRequestFilters from "./AccountRequestFilters";
import AccountRequestDetails from "./AccountRequestDetails";
import AccountRequestActions from "./AccountRequestActions";

const AccountRequestsPage = () => {
     const [requests, setRequests] = useState([]);
     const [selectedRequest, setSelectedRequest] = useState(null);

     const [status, setStatus] = useState("PENDING");
     const [search, setSearch] = useState("");

     const [page, setPage] = useState(1);
     const [pagination, setPagination] = useState({
          page: 1,
          totalPages: 1,
          totalRequests: 0,
     });

     const [loading, setLoading] = useState(true);
     const [error, setError] = useState("");
     const [actionLoading, setActionLoading] = useState(false);
     const [successMessage, setSuccessMessage] = useState("");

     const [isSidebarOpen, setIsSidebarOpen] = useState(false);

     const fetchRequests = useCallback(async () => {
          try {
               setLoading(true);
               setError("");

               const response = await AxiosInstance.get(
                    "/admin/account-requests",
                    {
                         params: {
                              status,
                              page,
                              limit: 10,
                         },
                    }
               );

               const data = response.data;

               const fetchedRequests = data.requests || [];

               setRequests(fetchedRequests);

               setPagination({
                    page: data.pagination?.page || page,
                    totalPages: data.pagination?.totalPages || 1,
                    totalRequests: data.pagination?.totalRequests ?? fetchedRequests.length,
               });

               // Keep selected request updated after refreshing.
               setSelectedRequest((previous) => {
                    if (!previous) return null;

                    return (
                         fetchedRequests.find(
                              (request) => request._id === previous._id
                         ) || null
                    );
               });
          } catch (err) {
               console.error("Account requests fetch error:", err);

               setError(
                    err.response?.data?.message ||
                    "Unable to fetch account requests. Please try again."
               );

               setRequests([]);
               setSelectedRequest(null);
          } finally {
               setLoading(false);
          }
     }, [status, page]);

     const fetchPendingRequests = () => {
          requests.map((request) => {
               if (request.status === "PENDING") {
                    return pendingRequests++;
               }
          })
          // console.log("count : ", count);
          // return count;
     }

     useEffect(() => {
          fetchRequests();
          fetchPendingRequests();
     }, [fetchRequests]);

     const filteredRequests = useMemo(() => {
          const searchValue = search.trim().toLowerCase();
          // console.log(requests);
          if (!searchValue) return requests;

          return requests.filter((request) => {
               const userName = request.user?.name || "";
               const email = request.user?.email || "";
               const mobile = request.user?.mobile || "";
               const accountType = request.accountType || "";

               return (
                    userName.toLowerCase().includes(searchValue) ||
                    email.toLowerCase().includes(searchValue) ||
                    // mobile.toLowerCase().includes(searchValue) ||
                    accountType.toLowerCase().includes(searchValue)
               );
          });
     }, [requests, search]);

     const handleStatusChange = (newStatus) => {
          setStatus(newStatus);
          setPage(1);
          setSearch("");
          setSelectedRequest(null);
          setSuccessMessage("");
     };

     const handleSearchChange = (value) => {
          setSearch(value);
     };

     const handlePageChange = (newPage) => {
          if (newPage < 1 || newPage > pagination.totalPages) return;

          setPage(newPage);
          setSelectedRequest(null);
     };

     const handleReviewRequest = async (action) => {
          if (!selectedRequest || actionLoading) return;

          const actionLabel = action === "APPROVE" ? "approve" : "reject";

          const confirmed = window.confirm(
               `Are you sure you want to ${actionLabel} this account request?`
          );

          if (!confirmed) return;

          try {
               setActionLoading(true);
               setError("");
               setSuccessMessage("");

               const response = await AxiosInstance.patch(
                    `/admin/account-requests/${selectedRequest._id}`,
                    { action }
               );

               setSuccessMessage(
                    response.data?.message ||
                    `Account request ${actionLabel}d successfully.`
               );

               setSelectedRequest(null);

               await fetchRequests();
          } catch (err) {
               console.error("Account request review error:", err);

               setError(
                    err.response?.data?.message ||
                    `Unable to ${actionLabel} this request. Please try again.`
               );
          } finally {
               setActionLoading(false);
          }
     };

     return (
          <div className="h-screen overflow-hidden bg-[#f4f7fc]">

               {/* Fixed Sidebar */}
               <AdminSidebar
                    isSidebarOpen={isSidebarOpen}
                    setIsSidebarOpen={setIsSidebarOpen}
               />

               {/* Main Application Area */}
               <div className="h-screen min-w-0 lg:ml-64">

                    {/* Fixed Navbar */}
                    <div className="fixed left-0 right-0 top-0 z-40 lg:left-64">
                         <AdminNavbar
                              setIsSidebarOpen={setIsSidebarOpen}
                         />
                    </div>

                    {/* Scrollable Main Content */}
                    <main className="mt-16 h-[calc(100vh-4rem)] overflow-y-auto overflow-x-hidden p-4 sm:p-6 lg:p-8">

                         {/* Page Header */}
                         <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                              <div>
                                   <div className="mb-2 flex items-center gap-2 text-sm font-medium text-[#53658f]">
                                        <FileText size={17} />
                                        <span>Admin / Account Requests</span>
                                   </div>

                                   <h1 className="text-2xl font-bold text-[#102752] sm:text-3xl">
                                        Account Requests
                                   </h1>

                                   <p className="mt-1 text-sm text-[#71809f]">
                                        Review and manage customer account opening applications.
                                   </p>
                              </div>

                              <button
                                   onClick={fetchRequests}
                                   disabled={loading}
                                   className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#dce5ff] bg-white px-4 py-2.5 text-sm font-semibold text-[#3155a6] shadow-sm transition hover:bg-[#f5f8ff] disabled:cursor-not-allowed disabled:opacity-60"
                              >
                                   <RefreshCw
                                        size={16}
                                        className={loading ? "animate-spin" : ""}
                                   />
                                   Refresh
                              </button>
                         </div>

                         {/* Feedback Messages */}
                         {error && (
                              <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                                   {error}
                              </div>
                         )}

                         {successMessage && (
                              <div className="mb-5 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
                                   {successMessage}
                              </div>
                         )}

                         {/* Filters */}
                         <AccountRequestFilters
                              status={status}
                              search={search}
                              onStatusChange={handleStatusChange}
                              onSearchChange={handleSearchChange}
                              totalRequests={pagination.totalRequests}
                         />

                         {/* Requests & Details */}
                         <div className="mt-6 grid grid-cols-1 gap-6 2xl:grid-cols-[minmax(0,1.6fr)_minmax(340px,0.9fr)]">

                              {/* Requests Table */}
                              <AccountRequestTable
                                   requests={filteredRequests}
                                   selectedRequest={selectedRequest}
                                   onSelectRequest={setSelectedRequest}
                                   loading={loading}
                                   page={page}
                                   totalPages={pagination.totalPages}
                                   onPageChange={handlePageChange}
                                   search={search}
                              />

                              {/* Request Details */}
                              <div className="space-y-5">
                                   <AccountRequestDetails request={selectedRequest} />

                                   {selectedRequest && (
                                        <AccountRequestActions
                                             request={selectedRequest}
                                             loading={actionLoading}
                                             onReview={handleReviewRequest}
                                        />
                                   )}
                              </div>

                         </div>

                    </main>
               </div>
          </div>
     );
};

export default AccountRequestsPage;