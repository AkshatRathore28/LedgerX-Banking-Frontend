
import { CARD_STATUS_STYLES } from "../userCards.config";

const CardStatusBadge = ({ status }) => {
     const normalizedStatus = String(status || "UNKNOWN").toUpperCase();

     const style =
          CARD_STATUS_STYLES[normalizedStatus] ||
          "bg-gray-100 text-gray-600 border-gray-200";

     return (
          <span
               className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${style}`}
          >
               {normalizedStatus}
          </span>
     );
};

export default CardStatusBadge;
