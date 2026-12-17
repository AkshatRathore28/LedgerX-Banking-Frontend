import { ShieldCheck, ShieldAlert } from "lucide-react";

const UserActionStatus = ({ status }) => {
     const isBlocked = status === "BLOCKED";

     return (
          <div
               className={`flex items-center gap-3 p-4 rounded-xl border ${isBlocked
                         ? "bg-red-50 border-red-200"
                         : "bg-green-50 border-green-200"
                    }`}
          >
               <div
                    className={`p-2 rounded-lg ${isBlocked ? "bg-red-100" : "bg-green-100"
                         }`}
               >
                    {isBlocked ? (
                         <ShieldAlert className="text-red-600" size={22} />
                    ) : (
                         <ShieldCheck className="text-green-600" size={22} />
                    )}
               </div>

               <div>
                    <p className="text-sm font-semibold text-gray-800">
                         Account Status
                    </p>

                    <p
                         className={`text-sm font-semibold mt-1 ${isBlocked ? "text-red-700" : "text-green-700"
                              }`}
                    >
                         {isBlocked ? "Blocked" : "Active"}
                    </p>
               </div>
          </div>
     );
};

export default UserActionStatus;