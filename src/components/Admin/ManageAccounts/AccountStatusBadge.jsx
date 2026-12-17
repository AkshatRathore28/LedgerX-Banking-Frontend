
const statusConfig = {
     ACTIVE: {
          label: "Active",
          className: "bg-green-50 text-green-700 border-green-200",
     },
     PENDING: {
          label: "Pending",
          className: "bg-blue-50 text-blue-700 border-blue-200",
     },
     DEBIT_RESTRICTED: {
          label: "Debit Restricted",
          className: "bg-orange-50 text-orange-700 border-orange-200",
     },
     BLOCKED: {
          label: "Blocked",
          className: "bg-red-50 text-red-700 border-red-200",
     },
     REJECTED: {
          label: "Rejected",
          className: "bg-red-50 text-red-700 border-red-200",
     },
     CLOSED: {
          label: "Closed",
          className: "bg-gray-100 text-gray-600 border-gray-200",
     },
};

function AccountStatusBadge({ status }) {
     const normalizedStatus = status?.toUpperCase() || "UNKNOWN";

     const config = statusConfig[normalizedStatus] || {
          label: normalizedStatus.replaceAll("_", " "),
          className: "bg-gray-100 text-gray-600 border-gray-200",
     };

     return (
          <span
               className={`inline-flex items-center whitespace-nowrap rounded-full border px-3 py-1 text-xs font-semibold ${config.className}`}
          >
               <span className="mr-1.5 h-1.5 w-1.5 rounded-full bg-current" />
               {config.label}
          </span>
     );
}

export default AccountStatusBadge;
