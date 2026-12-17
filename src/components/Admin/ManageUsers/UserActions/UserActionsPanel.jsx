import { Lock, Unlock } from "lucide-react";
import UserActionStatus from "./UserActionStatus";

const UserActionsPanel = ({
     status,
     loading,
     onBlock,
     onUnblock,
}) => {
     const isBlocked = status === "BLOCKED";

     return (
          <div className="bg-white border border-gray-200 rounded-xl p-5">
               <h3 className="text-base font-bold text-gray-800">
                    User Account Actions
               </h3>

               <p className="text-sm text-gray-500 mt-1 mb-5">
                    Manage the access and status of this customer.
               </p>

               <UserActionStatus status={status} />

               <div className="mt-5">
                    {isBlocked ? (
                         <button
                              type="button"
                              onClick={onUnblock}
                              disabled={loading}
                              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-green-600 hover:bg-green-700 text-white font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed transition"
                         >
                              <Unlock size={17} />
                              {loading ? "Processing..." : "Unblock User"}
                         </button>
                    ) : (
                         <button
                              type="button"
                              onClick={onBlock}
                              disabled={loading}
                              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-700 text-white font-semibold text-sm disabled:opacity-50 disabled:cursor-not-allowed transition"
                         >
                              <Lock size={17} />
                              {loading ? "Processing..." : "Block User"}
                         </button>
                    )}
               </div>

               <p className="text-xs text-gray-500 mt-4">
                    {isBlocked
                         ? "Unblocking restores access to the user and eligible accounts/cards blocked by this action."
                         : "Blocking restricts the customer's access and blocks associated active accounts and cards."}
               </p>
          </div>
     );
};

export default UserActionsPanel;