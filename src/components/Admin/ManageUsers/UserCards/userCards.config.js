
export const CARD_STATUS_STYLES = {
     REQUESTED: "bg-amber-50 text-amber-700 border-amber-200",
     APPROVED: "bg-sky-50 text-sky-700 border-sky-200",
     REJECTED: "bg-red-50 text-red-700 border-red-200",
     ACTIVE: "bg-green-50 text-green-700 border-green-200",
     FROZEN: "bg-orange-50 text-orange-700 border-orange-200",
     BLOCKED: "bg-red-50 text-red-700 border-red-200",
     CLOSED: "bg-gray-100 text-gray-600 border-gray-200",
};

export const CARD_STATUS_OPTIONS = [
     "ALL",
     "REQUESTED",
     "APPROVED",
     "REJECTED",
     "ACTIVE",
     "FROZEN",
     "BLOCKED",
     "CLOSED",
];

export const formatCardExpiry = (month, year) => {
     if (!month || !year) return "N/A";

     return `${String(month).padStart(2, "0")}/${String(year).slice(-2)}`;
};

export const formatCardNumber = (last4) => {
     return `•••• •••• •••• ${last4 || "----"}`;
};

export const getCardTypeLabel = (cardType) => {
     if (!cardType) return "Card";

     return String(cardType)
          .toLowerCase()
          .replace(/\b\w/g, (char) => char.toUpperCase());
};
