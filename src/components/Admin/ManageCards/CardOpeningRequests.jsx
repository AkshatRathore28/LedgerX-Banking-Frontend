
import React, { useState } from "react";
import { Check, X, LoaderCircle } from "lucide-react";
import cardService from "./cardService";
import CardStatusBadge from "./CardStatusBadge";

const CardOpeningRequests = ({
     requests = [],
     loading,
     onRefresh,
}) => {
     const [processingId, setProcessingId] = useState(null);
     const [remarks, setRemarks] = useState({});
     const [error, setError] = useState("");

     const handleReview = async (cardId, action) => {
          if (action === "REJECT" && !remarks[cardId]?.trim()) {
               setError("Please enter a rejection remark.");
               return;
          }

          try {
               setProcessingId(cardId);
               setError("");

               await cardService.reviewOpeningRequest(cardId, {
                    action,
                    remark: remarks[cardId]?.trim() || "",
               });

               setRemarks((previous) => {
                    const updated = { ...previous };
                    delete updated[cardId];
                    return updated;
               });

               onRefresh?.();
          } catch (err) {
               setError(
                    err.response?.data?.message || "Unable to review this request."
               );
          } finally {
               setProcessingId(null);
          }
     };

     if (loading) {
          return (
               <div className="space-y-3 rounded-2xl bg-white p-5">
                    {[1, 2, 3].map((item) => (
                         <div key={item} className="h-24 animate-pulse rounded-xl bg-gray-100" />
                    ))}
               </div>
          );
     }

     if (!requests.length) {
          return (
               <div className="rounded-2xl border border-gray-100 bg-white px-5 py-14 text-center">
                    <p className="font-semibold text-gray-700">No opening requests found</p>
                    <p className="mt-1 text-sm text-gray-500">
                         New card applications will appear here.
                    </p>
               </div>
          );
     }

     return (
          <div className="space-y-4">
               {error && (
                    <div className="rounded-xl border border-red-100 bg-red-50 p-3 text-sm text-red-600">
                         {error}
                    </div>
               )}

               {requests.map((request) => (
                    <div
                         key={request._id}
                         className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                    >
                         <div className="flex flex-wrap items-start justify-between gap-3">
                              <div>
                                   <h3 className="font-semibold text-gray-800">
                                        {request.cardHolderName ||
                                             request.user?.name ||
                                             request.user?.email ||
                                             "Card Applicant"}
                                   </h3>

                                   <p className="mt-1 text-sm text-gray-500">
                                        {request.user?.email || "—"}
                                   </p>
                              </div>

                              <CardStatusBadge status={request.status} />
                         </div>

                         <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                              <div className="rounded-xl bg-gray-50 p-3">
                                   <p className="text-xs text-gray-400">Card Type</p>
                                   <p className="mt-1 text-sm font-semibold text-gray-700">
                                        {request.cardType || "DEBIT"}
                                   </p>
                              </div>

                              <div className="rounded-xl bg-gray-50 p-3">
                                   <p className="text-xs text-gray-400">Linked Account</p>
                                   <p className="mt-1 text-sm font-semibold text-gray-700">
                                        {request.account?.accountNumber || "—"}
                                   </p>
                              </div>

                              <div className="rounded-xl bg-gray-50 p-3">
                                   <p className="text-xs text-gray-400">Requested At</p>
                                   <p className="mt-1 text-sm font-semibold text-gray-700">
                                        {request.createdAt
                                             ? new Date(request.createdAt).toLocaleDateString()
                                             : "—"}
                                   </p>
                              </div>
                         </div>

                         {request.status === "REQUESTED" && (
                              <div className="mt-4 border-t border-gray-100 pt-4">
                                   <textarea
                                        rows={2}
                                        value={remarks[request._id] || ""}
                                        onChange={(e) =>
                                             setRemarks((previous) => ({
                                                  ...previous,
                                                  [request._id]: e.target.value,
                                             }))
                                        }
                                        placeholder="Admin remark (required for rejection)..."
                                        className="w-full resize-none rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-blue-400"
                                   />

                                   <div className="mt-3 flex flex-wrap justify-end gap-2">
                                        <button
                                             disabled={processingId === request._id}
                                             onClick={() => handleReview(request._id, "REJECT")}
                                             className="inline-flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 disabled:opacity-50"
                                        >
                                             {processingId === request._id ? (
                                                  <LoaderCircle size={14} className="animate-spin" />
                                             ) : (
                                                  <X size={14} />
                                             )}
                                             Reject
                                        </button>

                                        <button
                                             disabled={processingId === request._id}
                                             onClick={() => handleReview(request._id, "APPROVE")}
                                             className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-4 py-2 text-xs font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                                        >
                                             {processingId === request._id ? (
                                                  <LoaderCircle size={14} className="animate-spin" />
                                             ) : (
                                                  <Check size={14} />
                                             )}
                                             Approve
                                        </button>
                                   </div>
                              </div>
                         )}
                    </div>
               ))}
          </div>
     );
};

export default CardOpeningRequests;
