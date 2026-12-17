import { AlertTriangle, X } from "lucide-react";

const UserActionConfirmation = ({
     action,
     userName,
     loading,
     onConfirm,
     onCancel,
}) => {
     if (!action) return null;

     const isBlock = action === "BLOCK";

     return (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4">
               <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6">
                    <div className="flex items-start justify-between">
                         <div
                              className={`p-3 rounded-xl ${isBlock ? "bg-red-50" : "bg-green-50"
                                   }`}
                         >
                              <AlertTriangle
                                   size={24}
                                   className={
                                        isBlock ? "text-red-600" : "text-green-600"
                                   }
                              />
                         </div>

                         <button
                              type="button"
                              onClick={onCancel}
                              disabled={loading}
                              className="p-2 rounded-lg hover:bg-gray-100 text-gray-500"
                              aria-label="Close confirmation"
                         >
                              <X size={19} />
                         </button>
                    </div>

                    <h3 className="text-lg font-bold text-gray-800 mt-4">
                         {isBlock ? "Block this user?" : "Unblock this user?"}
                    </h3>

                    <p className="text-sm text-gray-600 mt-2 leading-6">
                         {isBlock
                              ? `Are you sure you want to block ${userName || "this user"}? Their active accounts and cards will also be blocked, and their refresh-token sessions will be revoked.`
                              : `Are you sure you want to unblock ${userName || "this user"}? Eligible accounts and cards blocked by the user-level action will also be restored.`}
                    </p>

                    <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 mt-7">
                         <button
                              type="button"
                              onClick={onCancel}
                              disabled={loading}
                              className="px-4 py-2.5 rounded-lg border border-gray-200 text-gray-700 hover:bg-gray-50 text-sm font-semibold disabled:opacity-50"
                         >
                              Cancel
                         </button>

                         <button
                              type="button"
                              onClick={onConfirm}
                              disabled={loading}
                              className={`px-4 py-2.5 rounded-lg text-white text-sm font-semibold disabled:opacity-50 ${isBlock
                                        ? "bg-red-600 hover:bg-red-700"
                                        : "bg-green-600 hover:bg-green-700"
                                   }`}
                         >
                              {loading
                                   ? "Please wait..."
                                   : isBlock
                                        ? "Yes, Block User"
                                        : "Yes, Unblock User"}
                         </button>
                    </div>
               </div>
          </div>
     );
};

export default UserActionConfirmation;