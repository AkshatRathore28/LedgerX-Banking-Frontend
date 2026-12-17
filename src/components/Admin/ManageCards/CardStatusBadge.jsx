
import React from "react";

const statusStyles = {
     REQUESTED: "bg-amber-50 text-amber-700 border-amber-200",
     APPROVED: "bg-blue-50 text-blue-700 border-blue-200",
     REJECTED: "bg-red-50 text-red-700 border-red-200",
     ACTIVE: "bg-green-50 text-green-700 border-green-200",
     FROZEN: "bg-cyan-50 text-cyan-700 border-cyan-200",
     BLOCKED: "bg-red-50 text-red-700 border-red-200",
     CLOSED: "bg-gray-100 text-gray-600 border-gray-200",
};

const CardStatusBadge = ({ status }) => {
     const normalizedStatus = String(status || "UNKNOWN").toUpperCase();

     return (
          <span
               className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${statusStyles[normalizedStatus] ||
                    "bg-gray-100 text-gray-600 border-gray-200"
                    }`}
          >
               {normalizedStatus.replaceAll("_", " ")}
          </span>
     );
};

export default CardStatusBadge;
