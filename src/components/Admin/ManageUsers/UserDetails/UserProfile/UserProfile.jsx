
import { CalendarDays, UserRound } from "lucide-react";
import UserProfileInfo from "./UserProfileInfo";

const getInitials = (name = "") => {
     return name
          .trim()
          .split(/\s+/)
          .slice(0, 2)
          .map((part) => part[0]?.toUpperCase())
          .join("") || "U";
};

const UserProfile = ({ user }) => {
     const fullName =
          user.fullName ||
          user.name ||
          [user.firstName, user.lastName].filter(Boolean).join(" ") ||
          "Unnamed User";

     const profileImage =
          user.profileImage?.url ||
          user.profileImage?.secure_url ||
          (typeof user.profileImage === "string" ? user.profileImage : "");

     const status = user.status || "UNKNOWN";

     const statusStyles = {
          ACTIVE: "bg-green-50 text-green-700",
          BLOCKED: "bg-red-50 text-red-700",
          INACTIVE: "bg-gray-100 text-gray-600",
     };

     const createdAt = user.createdAt
          ? new Date(user.createdAt).toLocaleDateString("en-IN", {
               day: "2-digit",
               month: "short",
               year: "numeric",
          })
          : "Not available";

     return (
          <section className="overflow-hidden rounded-xl border border-gray-200 bg-white">
               <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                    <div className="flex items-center gap-4">
                         <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full bg-blue-50 text-xl font-semibold text-blue-600">
                              {profileImage ? (
                                   <img
                                        src={profileImage}
                                        alt={fullName}
                                        className="h-full w-full object-cover"
                                   />
                              ) : (
                                   getInitials(fullName)
                              )}
                         </div>

                         <div className="min-w-0">
                              <h2 className="truncate text-lg font-semibold text-gray-800">
                                   {fullName}
                              </h2>

                              <p className="mt-1 break-all text-xs text-gray-500">
                                   User ID: {user._id || user.id || "N/A"}
                              </p>

                              <span
                                   className={`mt-2 inline-flex rounded-full px-3 py-1 text-xs font-medium ${statusStyles[status] ||
                                        "bg-gray-100 text-gray-600"
                                        }`}
                              >
                                   {status}
                              </span>
                         </div>
                    </div>

                    <div className="flex flex-col gap-2 text-sm text-gray-500 sm:items-end">
                         <p className="flex items-center gap-2">
                              <CalendarDays size={16} />
                              Joined: {createdAt}
                         </p>
                    </div>
               </div>

               <div className="border-t border-gray-100 p-5 sm:p-6">
                    <UserProfileInfo user={user} />
               </div>
          </section>
     );
};

export default UserProfile;
