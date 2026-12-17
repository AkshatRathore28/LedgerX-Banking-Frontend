
import {
     Eye,
     Users,
} from "lucide-react";

const UsersTable = ({
     users = [],
     onSelectUser,
     selectedUserId,
}) => {

     // ==========================================
     // FORMAT DATE
     // ==========================================

     const formatDate = (date) => {

          if (!date) return "—";

          const parsedDate = new Date(date);

          if (Number.isNaN(parsedDate.getTime())) {
               return "—";
          }

          return parsedDate.toLocaleDateString("en-IN", {
               day: "2-digit",
               month: "short",
               year: "numeric",
          });

     };


     // ==========================================
     // USER NAME
     // ==========================================

     const getUserName = (user) => {

          if (user.fullName) return user.fullName;

          const name = [
               user.firstName,
               user.lastName,
          ].filter(Boolean).join(" ");

          return name || user.name || "Unnamed Customer";

     };


     // ==========================================
     // USER STATUS
     // ==========================================

     const getStatus = (status) => {

          const normalizedStatus = String(status || "UNKNOWN").toUpperCase();

          const styles = {
               ACTIVE: "bg-green-50 text-green-700 border-green-200",
               BLOCKED: "bg-red-50 text-red-700 border-red-200",
               INACTIVE: "bg-amber-50 text-amber-700 border-amber-200",
          };

          return {
               label: normalizedStatus,
               className:
                    styles[normalizedStatus] ||
                    "bg-slate-100 text-slate-600 border-slate-200",
          };

     };


     // ==========================================
     // EMPTY STATE
     // ==========================================

     if (!users.length) {

          return (

               <div className="flex flex-col items-center justify-center px-5 py-14 text-center">

                    <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-blue-500">
                         <Users size={26} />
                    </div>

                    <h3 className="text-base font-semibold text-slate-700">
                         No customers found
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                         Try changing your search or filters.
                    </p>

               </div>

          );

     }


     // ==========================================
     // TABLE
     // ==========================================

     return (

          <div className="w-full overflow-x-auto">

               <table className="w-full min-w-[850px] text-left">

                    <thead className="border-b border-slate-100 bg-slate-50">

                         <tr>

                              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                                   Customer
                              </th>

                              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                                   Email
                              </th>

                              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                                   Mobile
                              </th>

                              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                                   Status
                              </th>

                              <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500">
                                   Registered
                              </th>

                              <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
                                   Action
                              </th>

                         </tr>

                    </thead>


                    <tbody className="divide-y divide-slate-100">

                         {users.map((user) => {

                              const isSelected =
                                   selectedUserId === user._id;

                              const statusInfo = getStatus(user.status);

                              return (

                                   <tr
                                        key={user._id}
                                        onClick={() => onSelectUser?.(user)}
                                        onKeyDown={(event) => {

                                             if (
                                                  event.key === "Enter" ||
                                                  event.key === " "
                                             ) {
                                                  event.preventDefault();
                                                  onSelectUser?.(user);
                                             }

                                        }}
                                        tabIndex={0}
                                        role="button"
                                        aria-pressed={isSelected}
                                        className={`cursor-pointer transition ${isSelected
                                             ? "bg-blue-50/80"
                                             : "hover:bg-slate-50"
                                             }`}
                                   >

                                        {/* CUSTOMER */}

                                        <td className="px-5 py-4">

                                             <div className="flex items-center gap-3">

                                                  <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-full bg-blue-100 text-sm font-semibold text-blue-700">

                                                       {user.profileImage?.url ? (

                                                            <img
                                                                 src={user.profileImage.url}
                                                                 alt={getUserName(user)}
                                                                 className="h-full w-full object-cover"
                                                            />

                                                       ) : (

                                                            getUserName(user)
                                                                 .charAt(0)
                                                                 .toUpperCase()

                                                       )}

                                                  </div>

                                                  <div>

                                                       <p className="text-sm font-semibold text-slate-800">
                                                            {getUserName(user)}
                                                       </p>

                                                       <p className="mt-0.5 text-xs text-slate-400">
                                                            ID: {user._id?.slice(-8) || "—"}
                                                       </p>

                                                  </div>

                                             </div>

                                        </td>


                                        {/* EMAIL */}

                                        <td className="px-5 py-4">

                                             <span className="text-sm text-slate-600">
                                                  {user.email || "—"}
                                             </span>

                                        </td>


                                        {/* MOBILE */}

                                        <td className="px-5 py-4">

                                             <span className="text-sm text-slate-600">
                                                  {user.mobileNumber ||
                                                       user.mobile ||
                                                       user.phone ||
                                                       "—"}
                                             </span>

                                        </td>


                                        {/* STATUS */}

                                        <td className="px-5 py-4">

                                             <span
                                                  className={`inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold ${statusInfo.className}`}
                                             >
                                                  {statusInfo.label}
                                             </span>

                                        </td>


                                        {/* REGISTERED DATE */}

                                        <td className="px-5 py-4">

                                             <span className="text-sm text-slate-500">
                                                  {formatDate(
                                                       user.createdAt
                                                  )}
                                             </span>

                                        </td>


                                        {/* ACTION */}

                                        <td className="px-5 py-4 text-right">

                                             <button
                                                  type="button"
                                                  onClick={(event) => {
                                                       event.stopPropagation();
                                                       onSelectUser?.(user);
                                                  }}
                                                  className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition ${isSelected
                                                       ? "bg-blue-600 text-white"
                                                       : "border border-blue-100 bg-blue-50 text-blue-600 hover:bg-blue-100"
                                                       }`}
                                             >

                                                  <Eye size={14} />

                                                  {isSelected
                                                       ? "Selected"
                                                       : "View Details"
                                                  }

                                             </button>

                                        </td>

                                   </tr>

                              );

                         })}

                    </tbody>

               </table>

          </div>

     );

};

export default UsersTable;
