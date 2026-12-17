
export const TRANSACTION_STATUS_STYLES = {
     PENDING: "bg-amber-50 text-amber-700 border-amber-200",
     COMPLETED: "bg-green-50 text-green-700 border-green-200",
     FAILED: "bg-red-50 text-red-700 border-red-200",
     REJECTED: "bg-red-50 text-red-700 border-red-200",
     CANCELLED: "bg-gray-100 text-gray-600 border-gray-200",
};

export const TRANSACTION_DIRECTION_STYLES = {
     DEBIT: "bg-red-50 text-red-600 border-red-100",
     CREDIT: "bg-green-50 text-green-600 border-green-100",
};

export const TRANSACTION_STATUS_OPTIONS = [
     "ALL",
     "PENDING",
     "COMPLETED",
     "FAILED",
     "REJECTED",
     "CANCELLED",
];

export const TRANSACTION_DIRECTION_OPTIONS = [
     "ALL",
     "DEBIT",
     "CREDIT",
];

export const formatTransactionAmount = (amount, currency = "INR") => {
     const numericAmount = Number(amount);

     if (!Number.isFinite(numericAmount)) return "N/A";

     return new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: currency || "INR",
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
     }).format(numericAmount);
};

export const formatTransactionDate = (date) => {
     if (!date) return "N/A";

     const parsedDate = new Date(date);

     if (Number.isNaN(parsedDate.getTime())) return "N/A";

     return parsedDate.toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "short",
          year: "numeric",
     });
};

export const formatTransactionTime = (date) => {
     if (!date) return "N/A";

     const parsedDate = new Date(date);

     if (Number.isNaN(parsedDate.getTime())) return "N/A";

     return parsedDate.toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
     });
};

export const getAccountNumber = (account) => {
     if (!account) return "N/A";

     return account.accountNumber || "N/A";
};
