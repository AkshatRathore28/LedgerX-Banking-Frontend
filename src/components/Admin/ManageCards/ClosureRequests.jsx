
import React from "react";
import { Check, X, Clock, RefreshCw } from "lucide-react";

const ClosureRequests = ({
     requests = [],
     loading,
     onReview,
     onRefresh,
}) => {
     if (loading) {
          return (
               <div className="space-y-3 rounded-2xl bg-white p-5">
                    {[1, 2, 3].map((item) => (
                         <div key={item} className="h-24 animate-pulse rounded-xl bg-gray-100" />
                    ))}
               </div>
          );
     }

     return (
          <div className="rounded-2xl border border-gray-100 bg-white shadow-sm">
               <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 p-5">
                    <div>
                         <h3 className="font-bold text-gray-800">Card Closure Requests</h3>
                         <p className="mt-1 text-xs text-gray-500">
                              Review customer requests to close their cards.
                         </p>
                    </div>

                    <button
                         onClick={onRefresh}
                         className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-semibold text-gray-600 hover:bg-gray-50"
                    >
                         <RefreshCw size={14} />
                         Refresh
                    </button>
               </div>

               {!requests.length ? (
                    <div className="px-5 py-14 text-center">
                         <Clock size={34} className="mx-auto text-gray-300" />
                         <p className="mt-3 font-semibold text-gray-700">
                              No pending closure requests
                         </p>
                         <p className="mt-1 text-sm text-gray-500">
                              New customer requests will appear here.
                         </p>
                    </div>
               ) : (
                    <div className="divide-y divide-gray-100">
                         {requests.map((request) => (
                              <div
                                   key={request._id}
                                   className="flex flex-col justify-between gap-4 p-5 lg:flex-row lg:items-center"
                              >
                                   <div className="min-w-0">
                                        <p className="font-semibold text-gray-800">
                                             {request.cardHolderName ||
                                                  request.user?.name ||
                                                  request.user?.email ||
                                                  "Cardholder"}
                                        </p>

                                        <p className="mt-1 text-sm text-gray-500">
                                             Card ending ••••{" "}
                                             {request.cardNumberLast4 || request.last4 || "----"}
                                        </p>

                                        <p className="mt-1 text-xs text-gray-400">
                                             Account:{" "}
                                             {request.account?.accountNumber || "—"}
                                        </p>

                                        <p className="mt-2 text-xs text-gray-400">
                                             Requested:{" "}
                                             {request.closureRequestedAt
                                                  ? new Date(request.closureRequestedAt).toLocaleString()
                                                  : "—"}
                                        </p>
                                   </div>

                                   <div className="flex flex-wrap gap-2">
                                        <button
                                             onClick={() => onReview(request, "APPROVE")}
                                             className="inline-flex items-center gap-2 rounded-lg bg-green-50 px-4 py-2 text-xs font-semibold text-green-700 hover:bg-green-100"
                                        >
                                             <Check size={15} />
                                             Approve
                                        </button>

                                        <button
                                             onClick={() => onReview(request, "REJECT")}
                                             className="inline-flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
                                        >
                                             <X size={15} />
                                             Reject
                                        </button>
                                   </div>
                              </div>
                         ))}
                    </div>
               )}
          </div>
     );
};

export default ClosureRequests;
