
import {
     Check,
     X,
     RefreshCw,
     UserRound,
     CalendarDays,
     CreditCard,
     FileText,
} from "lucide-react";

import AccountStatusBadge from "./AccountStatusBadge";

const formatDate = (date) => {
     if (!date) return "—";

     const parsedDate = new Date(date);

     if (Number.isNaN(parsedDate.getTime())) return "—";

     return parsedDate.toLocaleString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
          hour: "2-digit",
          minute: "2-digit",
     });
};

function AccountClosureRequests({
     requests = [],
     loading = false,
     actionLoading = "",
     onReview,
     onRefresh,
}) {
     const getRequestId = (request) =>
          request._id || request.id;

     const getAccount = (request) =>
          request.account || request.accountId || {};

     const getCustomer = (request) =>
          request.user || request.customer || getAccount(request).user || {};

     const getStatus = (request) =>
          String(request.status || "PENDING").toUpperCase();

     const isPending = (request) =>
          ["PENDING", "REQUESTED"].includes(getStatus(request));

     return (
          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
               {/* Header */}
               <div className="flex flex-col gap-3 border-b border-gray-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                         <h2 className="font-bold text-gray-800">
                              Account Closure Requests
                         </h2>

                         <p className="mt-1 text-sm text-gray-500">
                              Review customer requests to close their accounts.
                         </p>
                    </div>

                    <button
                         type="button"
                         onClick={onRefresh}
                         disabled={loading}
                         className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:opacity-50"
                    >
                         <RefreshCw
                              size={15}
                              className={loading ? "animate-spin" : ""}
                         />
                         Refresh
                    </button>
               </div>

               {/* Requests */}
               <div className="divide-y divide-gray-100">
                    {loading ? (
                         <div className="flex min-h-52 flex-col items-center justify-center gap-3">
                              <div className="h-7 w-7 animate-spin rounded-full border-2 border-blue-600 border-t-transparent" />

                              <p className="text-sm text-gray-500">
                                   Loading closure requests...
                              </p>
                         </div>
                    ) : requests.length === 0 ? (
                         <div className="flex min-h-52 flex-col items-center justify-center px-5 text-center">
                              <FileText size={34} className="mb-3 text-gray-300" />

                              <p className="font-semibold text-gray-600">
                                   No closure requests found
                              </p>

                              <p className="mt-1 text-sm text-gray-400">
                                   Customer account closure requests will appear here.
                              </p>
                         </div>
                    ) : (
                         requests.map((request) => {
                              const requestId = getRequestId(request);
                              const account = getAccount(request);
                              const customer = getCustomer(request);
                              const status = getStatus(request);

                              const busy = actionLoading === requestId;

                              const accountNumber =
                                   account.accountNumber ||
                                   account.accountNo ||
                                   request.accountNumber ||
                                   "—";

                              const customerName =
                                   customer.fullName ||
                                   customer.name ||
                                   request.accountHolder ||
                                   "Customer";

                              return (
                                   <div
                                        key={requestId}
                                        className="p-5 transition hover:bg-gray-50/50"
                                   >
                                        <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
                                             {/* Request Information */}
                                             <div className="min-w-0 flex-1">
                                                  <div className="mb-4 flex flex-wrap items-center gap-3">
                                                       <h3 className="font-bold text-gray-800">
                                                            {customerName}
                                                       </h3>

                                                       <AccountStatusBadge status={status} />
                                                  </div>

                                                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                                       <div className="flex items-start gap-2">
                                                            <UserRound
                                                                 size={17}
                                                                 className="mt-0.5 text-blue-500"
                                                            />

                                                            <div>
                                                                 <p className="text-xs text-gray-500">
                                                                      Customer Email
                                                                 </p>

                                                                 <p className="mt-1 break-all text-sm font-medium text-gray-700">
                                                                      {customer.email || request.email || "—"}
                                                                 </p>
                                                            </div>
                                                       </div>

                                                       <div className="flex items-start gap-2">
                                                            <CreditCard
                                                                 size={17}
                                                                 className="mt-0.5 text-blue-500"
                                                            />

                                                            <div>
                                                                 <p className="text-xs text-gray-500">
                                                                      Account Number
                                                                 </p>

                                                                 <p className="mt-1 text-sm font-medium text-gray-700">
                                                                      {accountNumber}
                                                                 </p>
                                                            </div>
                                                       </div>

                                                       <div className="flex items-start gap-2">
                                                            <CalendarDays
                                                                 size={17}
                                                                 className="mt-0.5 text-blue-500"
                                                            />

                                                            <div>
                                                                 <p className="text-xs text-gray-500">
                                                                      Request Date
                                                                 </p>

                                                                 <p className="mt-1 text-sm font-medium text-gray-700">
                                                                      {formatDate(
                                                                           request.createdAt || request.requestDate
                                                                      )}
                                                                 </p>
                                                            </div>
                                                       </div>
                                                  </div>

                                                  {(request.reason || request.closureReason) && (
                                                       <div className="mt-4 rounded-lg bg-gray-50 p-3">
                                                            <p className="text-xs font-semibold text-gray-500">
                                                                 Closure Reason
                                                            </p>

                                                            <p className="mt-1 text-sm text-gray-700">
                                                                 {request.reason || request.closureReason}
                                                            </p>
                                                       </div>
                                                  )}
                                             </div>

                                             {/* Actions */}
                                             <div className="flex shrink-0 flex-wrap gap-2">
                                                  {isPending(request) ? (
                                                       <>
                                                            <button
                                                                 type="button"
                                                                 disabled={Boolean(actionLoading)}
                                                                 onClick={() =>
                                                                      onReview?.("approve", requestId)
                                                                 }
                                                                 className="inline-flex items-center gap-2 rounded-lg bg-green-50 px-4 py-2.5 text-sm font-semibold text-green-700 transition hover:bg-green-100 disabled:cursor-not-allowed disabled:opacity-50"
                                                            >
                                                                 {busy ? (
                                                                      <RefreshCw
                                                                           size={16}
                                                                           className="animate-spin"
                                                                      />
                                                                 ) : (
                                                                      <Check size={16} />
                                                                 )}

                                                                 Approve
                                                            </button>

                                                            <button
                                                                 type="button"
                                                                 disabled={Boolean(actionLoading)}
                                                                 onClick={() =>
                                                                      onReview?.("reject", requestId)
                                                                 }
                                                                 className="inline-flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50"
                                                            >
                                                                 <X size={16} />
                                                                 Reject
                                                            </button>
                                                       </>
                                                  ) : (
                                                       <span className="rounded-lg bg-gray-100 px-4 py-2.5 text-xs font-semibold text-gray-500">
                                                            Request Processed
                                                       </span>
                                                  )}
                                             </div>
                                        </div>
                                   </div>
                              );
                         })
                    )}
               </div>
          </div>
     );
}

export default AccountClosureRequests;
