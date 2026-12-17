
import React, { useState } from "react";
import { X, CheckCircle, XCircle } from "lucide-react";

const ReviewClosureModal = ({
     request,
     action,
     onClose,
     onSubmit,
     loading,
}) => {
     const [remark, setRemark] = useState("");

     if (!request) return null;

     const isApprove = action === "APPROVE";

     const handleSubmit = () => {
          if (!isApprove && !remark.trim()) return;
          onSubmit({ action, remark: remark.trim() });
     };

     return (
          <div className="fixed inset-0 z-[110] flex items-center justify-center bg-gray-900/40 p-4">
               <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl">
                    <div className="flex items-start justify-between">
                         <div className="flex items-center gap-3">
                              <div className={`rounded-xl p-3 ${isApprove ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"
                                   }`}>
                                   {isApprove ? <CheckCircle size={22} /> : <XCircle size={22} />}
                              </div>

                              <div>
                                   <h3 className="font-bold text-gray-800">
                                        {isApprove ? "Approve Closure" : "Reject Closure"}
                                   </h3>
                                   <p className="text-xs text-gray-500">Review card closure request</p>
                              </div>
                         </div>

                         <button
                              onClick={onClose}
                              className="rounded-lg bg-gray-100 p-2 text-gray-500 hover:bg-gray-200"
                         >
                              <X size={17} />
                         </button>
                    </div>

                    <div className="mt-5 rounded-xl bg-gray-50 p-3">
                         <p className="text-xs text-gray-500">Cardholder</p>
                         <p className="mt-1 text-sm font-semibold text-gray-800">
                              {request.cardHolderName || request.user?.name || request.user?.email || "—"}
                         </p>
                         <p className="mt-1 text-xs text-gray-500">
                              Card ending •••• {request.cardNumberLast4 || request.last4 || "----"}
                         </p>
                    </div>

                    <div className="mt-4">
                         <label className="mb-2 block text-sm font-medium text-gray-700">
                              Admin Remark {isApprove ? "(Optional)" : "(Required)"}
                         </label>

                         <textarea
                              rows={3}
                              value={remark}
                              onChange={(e) => setRemark(e.target.value)}
                              placeholder="Enter your review remark..."
                              className="w-full resize-none rounded-xl border border-gray-200 p-3 text-sm outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                         />
                    </div>

                    <div className="mt-5 flex gap-3">
                         <button
                              onClick={onClose}
                              disabled={loading}
                              className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-gray-600 hover:bg-gray-50"
                         >
                              Cancel
                         </button>

                         <button
                              onClick={handleSubmit}
                              disabled={loading || (!isApprove && !remark.trim())}
                              className={`flex-1 rounded-xl px-4 py-3 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50 ${isApprove
                                        ? "bg-green-600 hover:bg-green-700"
                                        : "bg-red-600 hover:bg-red-700"
                                   }`}
                         >
                              {loading ? "Processing..." : isApprove ? "Approve" : "Reject"}
                         </button>
                    </div>
               </div>
          </div>
     );
};

export default ReviewClosureModal;
