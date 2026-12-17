import { useEffect, useState } from "react";
import { ArrowRight, Clock3, FileText, LoaderCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";

import AxiosInstance from "../../../api/AxioxInstance";

const AccountRequests = () => {
     const navigate = useNavigate();

     const [requests, setRequests] = useState([]);
     const [loading, setLoading] = useState(true);

     useEffect(() => {
          const fetchPendingRequests = async () => {
               try {
                    const response = await AxiosInstance.get(
                         "/admin/account-requests",
                         {
                              params: {
                                   status: "PENDING",
                                   page: 1,
                                   limit: 5,
                              },
                         }
                    );

                    setRequests(response.data.requests || []);
               } catch (error) {
                    console.error(
                         "Dashboard account requests error:",
                         error
                    );
               } finally {
                    setLoading(false);
               }
          };

          fetchPendingRequests();
     }, []);

     return (
          <div className="rounded-2xl border border-[#dce5ff] bg-white p-5 shadow-sm">
               <div className="mb-5 flex items-center justify-between">
                    <div>
                         <h2 className="font-bold text-[#102752]">
                              Account Requests
                         </h2>

                         <p className="mt-1 text-xs text-[#8a98b5]">
                              Latest pending applications
                         </p>
                    </div>

                    <div className="rounded-xl bg-[#eef3ff] p-2.5 text-[#3155a6]">
                         <FileText size={19} />
                    </div>
               </div>

               {loading ? (
                    <div className="flex min-h-[150px] items-center justify-center">
                         <LoaderCircle
                              size={25}
                              className="animate-spin text-[#3155a6]"
                         />
                    </div>
               ) : requests.length === 0 ? (
                    <div className="flex min-h-[150px] flex-col items-center justify-center text-center">
                         <Clock3 size={30} className="text-[#a7b3ca]" />

                         <p className="mt-3 text-sm font-semibold text-[#53658f]">
                              No pending requests
                         </p>

                         <p className="mt-1 text-xs text-[#9aa6bd]">
                              All applications have been reviewed.
                         </p>
                    </div>
               ) : (
                    <div className="space-y-3">
                         {requests.map((request) => (
                              <div
                                   key={request._id}
                                   className="flex items-center justify-between gap-3 rounded-xl border border-[#edf1fa] p-3 transition hover:bg-[#f8faff]"
                              >
                                   <div className="flex min-w-0 items-center gap-3">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#eef3ff] font-bold text-[#3155a6]">
                                             {(request.user?.name || "U")
                                                  .charAt(0)
                                                  .toUpperCase()}
                                        </div>

                                        <div className="min-w-0">
                                             <p className="truncate text-sm font-semibold text-[#102752]">
                                                  {request.user?.name || "Unknown User"}
                                             </p>

                                             <p className="mt-1 text-xs text-[#8a98b5]">
                                                  {request.accountType} Account
                                             </p>
                                        </div>
                                   </div>

                                   <span className="shrink-0 rounded-full bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-700">
                                        Pending
                                   </span>
                              </div>
                         ))}
                    </div>
               )}

               <button
                    type="button"
                    onClick={() => navigate("/admin/account-requests")}
                    className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#dce5ff] py-3 text-sm font-semibold text-[#3155a6] transition hover:bg-[#f4f7fc]"
               >
                    View All Requests
                    <ArrowRight size={16} />
               </button>
          </div>
     );
};

export default AccountRequests;