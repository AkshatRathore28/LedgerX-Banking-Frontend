import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";

import AxioxInstance from "../../../../api/AxioxInstance";

import UserActionsPanel from "./UserActionsPanel";
import UserActionConfirmation from "./UserActionConfirmation";

const UserActions = ({ user, onUserUpdated }) => {
     const [status, setStatus] = useState(user?.status || "ACTIVE");
     const [confirmationAction, setConfirmationAction] = useState(null);

     const [loading, setLoading] = useState(false);
     const [message, setMessage] = useState("");
     const [error, setError] = useState("");

     useEffect(() => {
          setStatus(user?.status || "ACTIVE");
          setMessage("");
          setError("");
          setConfirmationAction(null);
     }, [user?._id, user?.status]);

     const handleUserAction = async () => {
          if (!user?._id) {
               setError("User information is missing.");
               return;
          }

          const action = confirmationAction;

          if (!action) return;

          try {
               setLoading(true);
               setError("");
               setMessage("");

               const endpoint =
                    action === "BLOCK"
                         ? `/admin/users/${user._id}/block`
                         : `/admin/users/${user._id}/unblock`;

               const response = await AxioxInstance.patch(endpoint);

               const updatedStatus =
                    response.data?.data?.status ||
                    (action === "BLOCK" ? "BLOCKED" : "ACTIVE");

               setStatus(updatedStatus);
               setMessage(
                    response.data?.message ||
                    `User ${action === "BLOCK" ? "blocked" : "unblocked"} successfully.`
               );

               setConfirmationAction(null);

               // Parent component ko updated status inform karna.
               onUserUpdated?.({
                    ...user,
                    status: updatedStatus,
               });
          } catch (err) {
               setError(
                    err.response?.data?.message ||
                    "Unable to update user status. Please try again."
               );
          } finally {
               setLoading(false);
          }
     };

     if (!user?._id) {
          return (
               <div className="bg-white border border-gray-200 rounded-xl p-5">
                    <p className="text-sm text-gray-500">
                         Please select a user to manage their account actions.
                    </p>
               </div>
          );
     }

     return (
          <div className="space-y-4">
               {message && (
                    <div className="flex items-start gap-2 p-4 rounded-xl bg-green-50 border border-green-200">
                         <CheckCircle2
                              size={19}
                              className="text-green-600 mt-0.5"
                         />

                         <p className="text-sm text-green-700">
                              {message}
                         </p>
                    </div>
               )}

               {error && (
                    <div className="flex items-start gap-2 p-4 rounded-xl bg-red-50 border border-red-200">
                         <AlertCircle
                              size={19}
                              className="text-red-600 mt-0.5"
                         />

                         <p className="text-sm text-red-700">
                              {error}
                         </p>
                    </div>
               )}

               <UserActionsPanel
                    status={status}
                    loading={loading}
                    onBlock={() => setConfirmationAction("BLOCK")}
                    onUnblock={() => setConfirmationAction("UNBLOCK")}
               />

               <UserActionConfirmation
                    action={confirmationAction}
                    userName={user.name}
                    loading={loading}
                    onConfirm={handleUserAction}
                    onCancel={() => setConfirmationAction(null)}
               />
          </div>
     );
};

export default UserActions;