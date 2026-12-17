// Reusable table configuration.

import {
     CheckCircle2,
     XCircle,
     ShieldCheck,
} from "lucide-react";

export const USER_STATUS_CONFIG = {
     ACTIVE: {
          label: "Active",
          className: "bg-green-50 text-green-700 border-green-200",
          icon: CheckCircle2,
     },

     BLOCKED: {
          label: "Blocked",
          className: "bg-red-50 text-red-700 border-red-200",
          icon: XCircle,
     },
};

export const USER_TABLE_COLUMNS = [
     "Customer",
     "Contact Details",
     "Account Status",
     "Email Verification",
     "Joined Date",
];

export const USER_FILTER_OPTIONS = [
     { label: "All Users", value: "ALL" },
     { label: "Active Users", value: "ACTIVE" },
     { label: "Blocked Users", value: "BLOCKED" },
];

export const USER_PAGE_SIZE_OPTIONS = [
     { label: "10 per page", value: 10 },
     { label: "20 per page", value: 20 },
     { label: "50 per page", value: 50 },
];

export const USER_STATS_CONFIG = [
     {
          key: "totalUsers",
          label: "Total Customers",
          icon: ShieldCheck,
          iconClass: "bg-blue-50 text-blue-600",
     },
     {
          key: "activeUsers",
          label: "Active Customers",
          icon: CheckCircle2,
          iconClass: "bg-green-50 text-green-600",
     },
     {
          key: "blockedUsers",
          label: "Blocked Customers",
          icon: XCircle,
          iconClass: "bg-red-50 text-red-600",
     },
     {
          key: "newUsers",
          label: "New Customers",
          icon: ShieldCheck,
          iconClass: "bg-purple-50 text-purple-600",
     },
];

export const formatUserDate = (date) => {
     if (!date) return "N/A";

     const parsedDate = new Date(date);

     if (Number.isNaN(parsedDate.getTime())) {
          return "N/A";
     }

     return parsedDate.toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
     });
};