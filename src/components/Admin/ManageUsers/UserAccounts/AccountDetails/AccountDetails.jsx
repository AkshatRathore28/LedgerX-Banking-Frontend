import { X } from "lucide-react";
import AccountInfo from "./AccountInfo";
import AccountStatusBadge from "../AccountsTable/AccountStatusBadge";

const AccountDetails = ({ account, onClose }) => {
     if (!account) return null;

     return (
          <div className="bg-white border border-gray-200 rounded-xl p-5 sm:p-6">
               <div className="flex items-start justify-between gap-4 mb-6">
                    <div>
                         <h3 className="text-lg font-bold text-gray-800">
                              Account Details
                         </h3>

                         <p className="text-sm text-gray-500 mt-1">
                              Complete information about this account.
                         </p>
                    </div>

                    <button
                         type="button"
                         onClick={onClose}
                         className="p-2 rounded-lg hover:bg-gray-100 text-gray-500"
                         aria-label="Close account details"
                    >
                         <X size={20} />
                    </button>
               </div>

               <div className="mb-5">
                    <AccountStatusBadge status={account.status} />
               </div>

               <AccountInfo account={account} />
          </div>
     );
};

export default AccountDetails;