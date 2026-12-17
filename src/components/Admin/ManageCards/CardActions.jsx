
import React, { useState } from "react";
import { Ban, Unlock, LoaderCircle } from "lucide-react";
import cardService from "./cardService";

const CardActions = ({ card, onUpdated }) => {
     const [showReason, setShowReason] = useState(false);
     const [reason, setReason] = useState("");
     const [loading, setLoading] = useState(false);
     const [error, setError] = useState("");

     const status = String(card?.status || "").toUpperCase();

     const handleBlock = async () => {
          if (!reason.trim()) {
               setError("Please enter a block reason.");
               return;
          }

          try {
               setLoading(true);
               setError("");

               await cardService.blockCard(card._id, reason.trim());

               setShowReason(false);
               setReason("");
               onUpdated?.();
          } catch (err) {
               setError(
                    err.response?.data?.message || "Unable to block this card."
               );
          } finally {
               setLoading(false);
          }
     };

     const handleUnblock = async () => {
          try {
               setLoading(true);
               setError("");

               await cardService.unblockCard(card._id);
               onUpdated?.();
          } catch (err) {
               setError(
                    err.response?.data?.message || "Unable to unblock this card."
               );
          } finally {
               setLoading(false);
          }
     };

     if (!["ACTIVE", "FROZEN", "BLOCKED"].includes(status)) {
          return null;
     }

     return (
          <div className="min-w-36 space-y-2">
               {status === "BLOCKED" ? (
                    <button
                         disabled={loading}
                         onClick={handleUnblock}
                         className="inline-flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2 text-xs font-semibold text-green-700 hover:bg-green-100 disabled:opacity-50"
                    >
                         {loading ? (
                              <LoaderCircle size={14} className="animate-spin" />
                         ) : (
                              <Unlock size={14} />
                         )}
                         Unblock
                    </button>
               ) : (
                    <>
                         {!showReason ? (
                              <button
                                   onClick={() => setShowReason(true)}
                                   className="inline-flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100"
                              >
                                   <Ban size={14} />
                                   Block
                              </button>
                         ) : (
                              <div className="w-52 space-y-2 rounded-xl border border-gray-200 bg-white p-3 shadow-sm">
                                   <textarea
                                        rows={2}
                                        value={reason}
                                        onChange={(e) => setReason(e.target.value)}
                                        placeholder="Enter block reason..."
                                        className="w-full resize-none rounded-lg border border-gray-200 p-2 text-xs outline-none focus:border-blue-400"
                                   />

                                   {error && (
                                        <p className="text-xs text-red-600">{error}</p>
                                   )}

                                   <div className="flex gap-2">
                                        <button
                                             disabled={loading}
                                             onClick={handleBlock}
                                             className="flex-1 rounded-lg bg-red-600 px-2 py-2 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                                        >
                                             {loading ? "Saving..." : "Confirm"}
                                        </button>

                                        <button
                                             onClick={() => {
                                                  setShowReason(false);
                                                  setReason("");
                                                  setError("");
                                             }}
                                             className="rounded-lg bg-gray-100 px-3 py-2 text-xs font-semibold text-gray-600"
                                        >
                                             Cancel
                                        </button>
                                   </div>
                              </div>
                         )}
                    </>
               )}

               {error && !showReason && (
                    <p className="max-w-40 text-xs text-red-600">{error}</p>
               )}
          </div>
     );
};

export default CardActions;
