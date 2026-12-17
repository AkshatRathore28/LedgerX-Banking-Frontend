
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";

import { TRANSACTION_DIRECTION_STYLES } from "../userTransactions.config";

const TransactionTypeBadge = ({ direction }) => {
     const normalizedDirection = String(direction || "UNKNOWN").toUpperCase();

     const isCredit = normalizedDirection === "CREDIT";

     const style =
          TRANSACTION_DIRECTION_STYLES[normalizedDirection] ||
          "bg-gray-100 text-gray-600 border-gray-200";

     const Icon = isCredit ? ArrowDownLeft : ArrowUpRight;

     return (
          <span
               className={`inline-flex items-center gap-1 rounded-full border px-3 py-1 text-xs font-semibold ${style}`}
          >
               <Icon size={13} />
               {normalizedDirection}
          </span>
     );
};

export default TransactionTypeBadge;
