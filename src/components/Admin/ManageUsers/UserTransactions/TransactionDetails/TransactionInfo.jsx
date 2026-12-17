
import {
     ArrowDownLeft,
     ArrowUpRight,
     CalendarDays,
     Clock3,
     Hash,
     Wallet,
     UserRound,
} from "lucide-react";

import {
     formatTransactionAmount,
     formatTransactionDate,
     formatTransactionTime,
     getAccountNumber,
} from "../userTransactions.config";

const TransactionInfo = ({ transaction }) => {
     const details = [
          {
               label: "Transaction ID",
               value: transaction._id || "N/A",
               icon: Hash,
          },
          {
               label: "Amount",
               value: formatTransactionAmount(
                    transaction.amount,
                    transaction.currency
               ),
               icon: Wallet,
          },
          {
               label: "Direction",
               value: transaction.direction || "N/A",
               icon:
                    transaction.direction === "CREDIT"
                         ? ArrowDownLeft
                         : ArrowUpRight,
          },
          {
               label: "Sender Account",
               value: getAccountNumber(transaction.senderAccount),
               icon: UserRound,
          },
          {
               label: "Receiver Account",
               value: getAccountNumber(transaction.receiverAccount),
               icon: UserRound,
          },
          {
               label: "Date",
               value: formatTransactionDate(transaction.createdAt),
               icon: CalendarDays,
          },
          {
               label: "Time",
               value: formatTransactionTime(transaction.createdAt),
               icon: Clock3,
          },
     ];

     return (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
               {details.map(({ label, value, icon: Icon }) => (
                    <div
                         key={label}
                         className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50/70 p-4"
                    >
                         <div className="rounded-lg bg-white p-2 text-blue-600 shadow-sm">
                              <Icon size={17} />
                         </div>

                         <div className="min-w-0">
                              <p className="text-xs text-gray-400">{label}</p>

                              <p className="mt-1 break-all text-sm font-semibold text-gray-700">
                                   {value}
                              </p>
                         </div>
                    </div>
               ))}
          </div>
     );
};

export default TransactionInfo;
