import React, { useCallback, useEffect, useState } from "react";
import {
     MonitorSmartphone,
     RefreshCw,
     LogOut,
     Laptop,
     Smartphone,
     Globe,
     Search,
     UserRound,
} from "lucide-react";

import {
     getActiveCustomerSessions,
     revokeAllCustomerSessions,
     revokeCustomerSession,
} from "../settingsService";

const formatDate = (value) => {
     if (!value) return "Not available";

     const date = new Date(value);

     if (Number.isNaN(date.getTime())) return "Not available";

     return date.toLocaleString();
};

const getDeviceName = (deviceInfo) => {
     if (!deviceInfo) return "Unknown device";

     if (typeof deviceInfo === "string") return deviceInfo;

     try {
          return (
               deviceInfo.device ||
               deviceInfo.browser ||
               deviceInfo.os ||
               JSON.stringify(deviceInfo)
          );
     } catch {
          return "Unknown device";
     }
};

const SessionManagement = () => {
     const [sessions, setSessions] = useState([]);
     const [loading, setLoading] = useState(true);
     const [actionId, setActionId] = useState("");
     const [search, setSearch] = useState("");
     const [message, setMessage] = useState("");
     const [error, setError] = useState("");

     const loadSessions = useCallback(async () => {
          try {
               setLoading(true);
               setError("");

               const response = await getActiveCustomerSessions();
               setSessions(response.data?.sessions || []);
          } catch (err) {
               setError(
                    err.response?.data?.message || "Unable to load customer sessions."
               );
          } finally {
               setLoading(false);
          }
     }, []);

     useEffect(() => {
          loadSessions();
     }, [loadSessions]);

     const handleRevokeSession = async (session) => {
          const userId = session.user?._id;
          const sessionId = session.sessionId;

          if (!userId || !sessionId) {
               setError("Session information is incomplete. Cannot revoke this session.");
               return;
          }

          if (!window.confirm("Are you sure you want to revoke this session?")) {
               return;
          }

          try {
               setActionId(sessionId);
               setError("");
               setMessage("");

               const response = await revokeCustomerSession(userId, sessionId);

               setMessage(response.data?.message || "Customer session revoked.");
               await loadSessions();
          } catch (err) {
               setError(err.response?.data?.message || "Unable to revoke session.");
          } finally {
               setActionId("");
          }
     };

     const handleRevokeAll = async () => {
          if (!sessions.length) return;

          const confirmed = window.confirm(
               "This will revoke all active customer sessions. Continue?"
          );

          if (!confirmed) return;

          try {
               setActionId("all");
               setError("");
               setMessage("");

               const response = await revokeAllCustomerSessions();

               setMessage(
                    response.data?.message || "All active customer sessions revoked."
               );

               await loadSessions();
          } catch (err) {
               setError(
                    err.response?.data?.message || "Unable to revoke all sessions."
               );
          } finally {
               setActionId("");
          }
     };

     const filteredSessions = sessions.filter((session) => {
          const name = session.user?.name || "";
          const email = session.user?.email || "";
          const device = getDeviceName(session.deviceInfo);

          const query = search.toLowerCase();

          return (
               name.toLowerCase().includes(query) ||
               email.toLowerCase().includes(query) ||
               device.toLowerCase().includes(query)
          );
     });

     return (
          <div className="space-y-6">
               <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                    <div className="flex flex-wrap items-center justify-between gap-4">
                         <div className="flex items-center gap-3">
                              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                                   <MonitorSmartphone size={22} />
                              </div>
                              <div>
                                   <h2 className="text-lg font-bold text-slate-800">
                                        Customer Sessions
                                   </h2>
                                   <p className="text-sm text-slate-500">
                                        View and manage active customer login sessions.
                                   </p>
                              </div>
                         </div>

                         <button
                              type="button"
                              onClick={loadSessions}
                              disabled={loading}
                              className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-60"
                         >
                              <RefreshCw size={16} />
                              Refresh
                         </button>
                    </div>

                    {error && (
                         <div className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                              {error}
                         </div>
                    )}

                    {message && (
                         <div className="mt-5 rounded-lg bg-green-50 p-3 text-sm text-green-700">
                              {message}
                         </div>
                    )}

                    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                         <div className="rounded-xl bg-blue-50 p-5">
                              <p className="text-sm text-blue-600">Active Customer Sessions</p>
                              <p className="mt-2 text-3xl font-bold text-slate-800">
                                   {sessions.length}
                              </p>
                         </div>

                         <div className="rounded-xl bg-slate-50 p-5">
                              <p className="text-sm text-slate-500">Session Status</p>
                              <p className="mt-2 text-lg font-bold text-green-600">
                                   Active Sessions
                              </p>
                         </div>
                    </div>

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                         <div className="relative flex-1">
                              <Search
                                   size={18}
                                   className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                              />
                              <input
                                   value={search}
                                   onChange={(e) => setSearch(e.target.value)}
                                   placeholder="Search customer, email or device..."
                                   className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-500"
                              />
                         </div>

                         <button
                              type="button"
                              onClick={handleRevokeAll}
                              disabled={loading || !sessions.length || actionId === "all"}
                              className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 px-4 py-3 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                         >
                              <LogOut size={17} />
                              {actionId === "all" ? "Revoking..." : "Revoke All Sessions"}
                         </button>
                    </div>
               </div>

               <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                    <h3 className="mb-5 font-bold text-slate-800">
                         Active Login Sessions
                    </h3>

                    {loading ? (
                         <p className="py-8 text-center text-sm text-slate-500">
                              Loading sessions...
                         </p>
                    ) : filteredSessions.length === 0 ? (
                         <div className="py-10 text-center">
                              <MonitorSmartphone
                                   size={35}
                                   className="mx-auto mb-3 text-slate-300"
                              />
                              <p className="font-medium text-slate-700">No sessions found</p>
                              <p className="mt-1 text-sm text-slate-400">
                                   There are no matching active customer sessions.
                              </p>
                         </div>
                    ) : (
                         <div className="space-y-4">
                              {filteredSessions.map((session, index) => {
                                   const sessionId = session.sessionId || `session-${index}`;

                                   return (
                                        <div
                                             key={sessionId}
                                             className="rounded-xl border border-slate-200 p-4"
                                        >
                                             <div className="flex flex-col justify-between gap-4 sm:flex-row">
                                                  <div className="flex min-w-0 gap-3">
                                                       <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                                            {String(session.deviceInfo || "")
                                                                 .toLowerCase()
                                                                 .includes("mobile") ? (
                                                                 <Smartphone size={21} />
                                                            ) : (
                                                                 <Laptop size={21} />
                                                            )}
                                                       </div>

                                                       <div className="min-w-0">
                                                            <p className="font-semibold text-slate-800">
                                                                 {session.user?.name || "Unknown Customer"}
                                                            </p>
                                                            <p className="break-all text-sm text-slate-500">
                                                                 {session.user?.email || "Email unavailable"}
                                                            </p>
                                                            <p className="mt-2 text-sm font-medium text-slate-700">
                                                                 {getDeviceName(session.deviceInfo)}
                                                            </p>
                                                       </div>
                                                  </div>

                                                  <div className="flex shrink-0 items-start">
                                                       <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                                                            {session.status || "ACTIVE"}
                                                       </span>
                                                  </div>
                                             </div>

                                             <div className="mt-4 grid grid-cols-1 gap-3 border-t border-slate-100 pt-4 sm:grid-cols-2">
                                                  <div>
                                                       <p className="text-xs text-slate-400">IP Address</p>
                                                       <p className="mt-1 flex items-center gap-2 text-sm text-slate-700">
                                                            <Globe size={14} />
                                                            {session.ipAddress || "Not available"}
                                                       </p>
                                                  </div>

                                                  <div>
                                                       <p className="text-xs text-slate-400">Login At</p>
                                                       <p className="mt-1 text-sm text-slate-700">
                                                            {formatDate(session.loginAt)}
                                                       </p>
                                                  </div>

                                                  <div>
                                                       <p className="text-xs text-slate-400">Last Active</p>
                                                       <p className="mt-1 text-sm text-slate-700">
                                                            {formatDate(session.lastActiveAt)}
                                                       </p>
                                                  </div>

                                                  <div>
                                                       <p className="text-xs text-slate-400">Customer ID</p>
                                                       <p className="mt-1 flex items-center gap-1 break-all text-sm text-slate-700">
                                                            <UserRound size={14} />
                                                            {session.user?._id || "Not available"}
                                                       </p>
                                                  </div>
                                             </div>

                                             <div className="mt-4 flex justify-end border-t border-slate-100 pt-4">
                                                  <button
                                                       type="button"
                                                       onClick={() => handleRevokeSession(session)}
                                                       disabled={actionId === sessionId || actionId === "all"}
                                                       className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-50"
                                                  >
                                                       <LogOut size={15} />
                                                       {actionId === sessionId ? "Revoking..." : "Revoke Session"}
                                                  </button>
                                             </div>
                                        </div>
                                   );
                              })}
                         </div>
                    )}
               </div>
          </div>
     );
};

export default SessionManagement;