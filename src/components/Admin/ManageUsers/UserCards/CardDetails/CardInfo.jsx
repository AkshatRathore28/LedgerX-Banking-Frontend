
import {
     CreditCard,
     UserRound,
     CalendarDays,
     Building2,
     ShieldCheck,
} from "lucide-react";

import {
     formatCardExpiry,
     formatCardNumber,
     getCardTypeLabel,
} from "../userCards.config";

const CardInfo = ({ card }) => {
     const details = [
          {
               label: "Card Holder",
               value: card.cardHolderName || "N/A",
               icon: UserRound,
          },
          {
               label: "Card Type",
               value: getCardTypeLabel(card.cardType),
               icon: CreditCard,
          },
          {
               label: "Card Network",
               value: card.cardNetwork || "N/A",
               icon: ShieldCheck,
          },
          {
               label: "Card Number",
               value: formatCardNumber(card.cardNumberLast4),
               icon: CreditCard,
          },
          {
               label: "Expiry Date",
               value: formatCardExpiry(card.expiryMonth, card.expiryYear),
               icon: CalendarDays,
          },
          {
               label: "Linked Account",
               value: card.account?.accountNumber || "N/A",
               icon: Building2,
          },
          {
               label: "Account Type",
               value: card.account?.accountType || "N/A",
               icon: Building2,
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
                              <p className="mt-1 break-words text-sm font-semibold text-gray-700">
                                   {value}
                              </p>
                         </div>
                    </div>
               ))}
          </div>
     );
};

export default CardInfo;
