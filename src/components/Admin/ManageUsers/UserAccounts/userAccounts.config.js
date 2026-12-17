export const ACCOUNT_STATUS_CONFIG = {
     ACTIVE: {
          label: "Active",
          className: "bg-green-50 text-green-700 border-green-200",
     },
     FROZEN: {
          label: "Frozen",
          className: "bg-blue-50 text-blue-700 border-blue-200",
     },
     CLOSED: {
          label: "Closed",
          className: "bg-gray-100 text-gray-600 border-gray-200",
     },
};

export const ACCOUNT_TYPE_CONFIG = {
     SAVING: "Savings Account",
     CURRENT: "Current Account",
};

export const formatCurrency = (amount, currency = "INR") => {
     return new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency,
          maximumFractionDigits: 2,
     }).format(Number(amount || 0));
};

export const formatDate = (date) => {
     if (!date) return "N/A";

     return new Date(date).toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
     });
};