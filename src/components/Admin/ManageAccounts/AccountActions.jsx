
import {
     Ban,
     ShieldCheck,
     ShieldAlert,
     Lock,
     Unlock,
     LoaderCircle,
} from "lucide-react";

function ActionButton({
     label,
     icon: Icon,
     onClick,
     loading,
     disabled,
     variant = "default",
}) {
     const styles = {
          danger: "border-red-200 bg-red-50 text-red-600 hover:bg-red-100",
          success: "border-green-200 bg-green-50 text-green-700 hover:bg-green-100",
          warning: "border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100",
          default: "border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100",
     };

     return (
          <button
               type="button"
               disabled={loading || disabled}
               onClick={onClick}
               className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${styles[variant]}`}
          >
               {loading ? (
                    <LoaderCircle size={17} className="animate-spin" />
               ) : (
                    <Icon size={17} />
               )}

               {loading ? "Processing..." : label}
          </button>
     );
}

function AccountActions({
     account,
     loadingAction = "",
     onAction,
}) {
     if (!account) return null;

     const status = account.status;
     const restrictionSource = account.debitRestrictionSource;

     const handleAction = (action) => {
          onAction?.(action, account._id || account.id);
     };

     return (
          <div className="rounded-2xl border border-gray-100 bg-white p-5">
               <div className="mb-4">
                    <h3 className="font-bold text-gray-800">
                         Account Actions
                    </h3>

                    <p className="mt-1 text-sm text-gray-500">
                         Manage account access and debit permissions.
                    </p>
               </div>

               <div className="flex flex-wrap gap-3">
                    {status === "ACTIVE" && (
                         <>
                              <ActionButton
                                   label="Block Account"
                                   icon={Ban}
                                   variant="danger"
                                   loading={loadingAction === "block"}
                                   disabled={Boolean(loadingAction)}
                                   onClick={() => handleAction("block")}
                              />

                              <ActionButton
                                   label="Restrict Debit"
                                   icon={ShieldAlert}
                                   variant="warning"
                                   loading={loadingAction === "restrict"}
                                   disabled={Boolean(loadingAction)}
                                   onClick={() => handleAction("restrict")}
                              />
                         </>
                    )}

                    {status === "BLOCKED" && (
                         <ActionButton
                              label="Unblock Account"
                              icon={Unlock}
                              variant="success"
                              loading={loadingAction === "unblock"}
                              disabled={Boolean(loadingAction)}
                              onClick={() => handleAction("unblock")}
                         />
                    )}

                    {status === "DEBIT_RESTRICTED" && (
                         <>
                              {restrictionSource === "ADMIN" && (
                                   <ActionButton
                                        label="Remove Debit Restriction"
                                        icon={ShieldCheck}
                                        variant="success"
                                        loading={loadingAction === "unrestrict"}
                                        disabled={Boolean(loadingAction)}
                                        onClick={() => handleAction("unrestrict")}
                                   />
                              )}

                              {restrictionSource === "CUSTOMER" && (
                                   <div className="flex items-center gap-2 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-700">
                                        <Lock size={17} />
                                        Debit restriction requested by customer.
                                   </div>
                              )}
                         </>
                    )}

                    {!["ACTIVE", "BLOCKED", "DEBIT_RESTRICTED"].includes(status) && (
                         <div className="rounded-xl bg-gray-50 px-4 py-3 text-sm text-gray-500">
                              No actions are available for this account status.
                         </div>
                    )}
               </div>
          </div>
     );
}

export default AccountActions;
