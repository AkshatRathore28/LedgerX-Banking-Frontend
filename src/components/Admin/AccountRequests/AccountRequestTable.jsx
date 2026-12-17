import {
     ChevronLeft,
     ChevronRight,
     Inbox,
     LoaderCircle,
} from "lucide-react";

const AccountRequestTable = ({
     requests,
     selectedRequest,
     onSelectRequest,
     loading,
     page,
     totalPages,
     onPageChange,
     search,
}) => {
     const getStatusStyle = (status) => {
          switch (status) {
               case "PENDING":
                    return "bg-amber-50 text-amber-700 border-amber-200";

               case "ACTIVE":
                    return "bg-green-50 text-green-700 border-green-200";

               case "REJECTED":
                    return "bg-red-50 text-red-700 border-red-200";

               default:
                    return "bg-gray-50 text-gray-600 border-gray-200";
          }
     };

     const formatDate = (date) => {
          if (!date) return "N/A";

          return new Date(date).toLocaleDateString("en-IN", {
               day: "2-digit",
               month: "short",
               year: "numeric",
          });
     };

     return (
          <div className="overflow-hidden rounded-2xl border border-[#dce5ff] bg-white shadow-sm">
               <div className="flex items-center justify-between border-b border-[#edf1fa] px-5 py-4">
                    <div>
                         <h2 className="font-bold text-[#102752]">
                              Applications
                         </h2>

                         <p className="mt-1 text-xs text-[#71809f]">
                              Select an application to view its details.
                         </p>
                    </div>

                    <span className="rounded-lg bg-[#eef3ff] px-3 py-1.5 text-xs font-semibold text-[#3155a6]">
                         {requests.length} Records
                    </span>
               </div>

               <div className="overflow-x-auto">
                    <table className="w-full min-w-[650px] text-left">
                         <thead className="bg-[#f8faff]">
                              <tr className="text-xs font-semibold uppercase tracking-wide text-[#71809f]">
                                   <th className="px-5 py-4">Customer</th>
                                   <th className="px-5 py-4">Account Type</th>
                                   <th className="px-5 py-4">Applied On</th>
                                   <th className="px-5 py-4">Status</th>
                                   <th className="px-5 py-4">Action</th>
                              </tr>
                         </thead>

                         <tbody className="divide-y divide-[#edf1fa]">
                              {loading ? (
                                   <tr>
                                        <td colSpan="5" className="px-5 py-14 text-center">
                                             <LoaderCircle
                                                  size={26}
                                                  className="mx-auto animate-spin text-[#3155a6]"
                                             />

                                             <p className="mt-3 text-sm text-[#71809f]">
                                                  Loading account requests...
                                             </p>
                                        </td>
                                   </tr>
                              ) : requests.length === 0 ? (
                                   <tr>
                                        <td colSpan="5" className="px-5 py-14 text-center">
                                             <Inbox
                                                  size={34}
                                                  className="mx-auto text-[#a7b3ca]"
                                             />

                                             <p className="mt-3 font-semibold text-[#53658f]">
                                                  {search
                                                       ? "No matching requests found"
                                                       : "No account requests found"}
                                             </p>

                                             <p className="mt-1 text-xs text-[#9aa6bd]">
                                                  There are no applications to display here.
                                             </p>
                                        </td>
                                   </tr>
                              ) : (
                                   requests.map((request) => {
                                        const isSelected =
                                             selectedRequest?._id === request._id;

                                        return (
                                             <tr
                                                  key={request._id}
                                                  onClick={() => onSelectRequest(request)}
                                                  className={`cursor-pointer transition ${isSelected
                                                       ? "bg-[#eef3ff]"
                                                       : "hover:bg-[#f8faff]"
                                                       }`}
                                             >
                                                  <td className="px-5 py-4">
                                                       <p className="font-semibold text-[#102752]">
                                                            {request.user?.name || "Unknown User"}
                                                       </p>

                                                       <p className="mt-1 text-xs text-[#8a98b5]">
                                                            {request.user?.email || "No email"}
                                                       </p>
                                                  </td>

                                                  <td className="px-5 py-4">
                                                       <span className="rounded-lg bg-[#f0f4ff] px-3 py-1.5 text-xs font-semibold text-[#3155a6]">
                                                            {request.accountType || "N/A"}
                                                       </span>
                                                  </td>

                                                  <td className="px-5 py-4 text-sm text-[#53658f]">
                                                       {formatDate(
                                                            request.createdAt || request.updatedAt
                                                       )}
                                                  </td>

                                                  <td className="px-5 py-4">
                                                       <span
                                                            className={`rounded-full border px-3 py-1 text-xs font-semibold ${getStatusStyle(
                                                                 request.status
                                                            )}`}
                                                       >
                                                            {request.status}
                                                       </span>
                                                  </td>

                                                  <td className="px-5 py-4">
                                                       <button
                                                            type="button"
                                                            onClick={(e) => {
                                                                 e.stopPropagation();
                                                                 onSelectRequest(request);
                                                            }}
                                                            className="text-sm font-semibold text-[#3155a6] hover:underline"
                                                       >
                                                            View Details
                                                       </button>
                                                  </td>
                                             </tr>
                                        );
                                   })
                              )}
                         </tbody>
                    </table>
               </div>

               {/* Pagination */}
               {!loading && totalPages > 1 && (
                    <div className="flex items-center justify-between border-t border-[#edf1fa] px-5 py-4">
                         <p className="text-xs text-[#71809f]">
                              Page {page} of {totalPages}
                         </p>

                         <div className="flex items-center gap-2">
                              <button
                                   onClick={() => onPageChange(page - 1)}
                                   disabled={page <= 1}
                                   className="rounded-lg border border-[#dce5ff] p-2 text-[#53658f] transition hover:bg-[#f4f7fc] disabled:cursor-not-allowed disabled:opacity-40"
                              >
                                   <ChevronLeft size={17} />
                              </button>

                              <button
                                   onClick={() => onPageChange(page + 1)}
                                   disabled={page >= totalPages}
                                   className="rounded-lg border border-[#dce5ff] p-2 text-[#53658f] transition hover:bg-[#f4f7fc] disabled:cursor-not-allowed disabled:opacity-40"
                              >
                                   <ChevronRight size={17} />
                              </button>
                         </div>
                    </div>
               )}
          </div>
     );
};

export default AccountRequestTable;