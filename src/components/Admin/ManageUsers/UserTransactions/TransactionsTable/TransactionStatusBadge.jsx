
import { TRANSACTION_STATUS_STYLES } from "../userTransactions.config";

const TransactionStatusBadge = ({ status }) => {
     const normalizedStatus = String(status || "UNKNOWN").toUpperCase();

     const style =
          TRANSACTION_STATUS_STYLES[normalizedStatus] ||
          "bg-gray-100 text-gray-600 border-gray-200";

     return (
          <span
               className={`inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${style}`}
          >
               {normalizedStatus}
          </span>
     );
};

export default TransactionStatusBadge;
