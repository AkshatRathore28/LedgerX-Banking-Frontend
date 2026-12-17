import { ACCOUNT_STATUS_CONFIG } from "../userAccounts.config";

const AccountStatusBadge = ({ status }) => {
     const config = ACCOUNT_STATUS_CONFIG[status] || {
          label: status || "Unknown",
          className: "bg-gray-100 text-gray-600 border-gray-200",
     };

     return (
          <span
               className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold border ${config.className}`}
          >
               {config.label}
          </span>
     );
};

export default AccountStatusBadge;