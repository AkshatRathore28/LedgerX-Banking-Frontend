
import { Eye, CreditCard } from "lucide-react";
import CardStatusBadge from "./CardStatusBadge";
import {
     formatCardExpiry,
     formatCardNumber,
     getCardTypeLabel,
} from "../userCards.config";

const CardsTable = ({ cards = [], selectedCardId, onSelectCard }) => {
     if (!cards.length) {
          return (
               <div className="rounded-2xl border border-gray-100 bg-white px-6 py-12 text-center">
                    <CreditCard className="mx-auto mb-3 text-gray-300" size={36} />

                    <h3 className="font-semibold text-gray-700">
                         No cards found
                    </h3>

                    <p className="mt-1 text-sm text-gray-400">
                         This customer does not have any cards.
                    </p>
               </div>
          );
     }

     return (
          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
               <div className="overflow-x-auto">
                    <table className="w-full min-w-[850px] text-left">
                         <thead className="bg-gray-50">
                              <tr className="text-xs uppercase tracking-wide text-gray-500">
                                   <th className="px-5 py-4 font-semibold">Card</th>
                                   <th className="px-5 py-4 font-semibold">Card Number</th>
                                   <th className="px-5 py-4 font-semibold">Account</th>
                                   <th className="px-5 py-4 font-semibold">Expiry</th>
                                   <th className="px-5 py-4 font-semibold">Status</th>
                                   <th className="px-5 py-4 text-right font-semibold">Action</th>
                              </tr>
                         </thead>

                         <tbody className="divide-y divide-gray-100">
                              {cards.map((card) => (
                                   <tr
                                        key={card._id}
                                        className={`transition hover:bg-blue-50/40 ${selectedCardId === card._id
                                                  ? "bg-blue-50/60"
                                                  : ""
                                             }`}
                                   >
                                        <td className="px-5 py-4">
                                             <div className="flex items-center gap-3">
                                                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                                                       <CreditCard size={19} />
                                                  </div>

                                                  <div>
                                                       <p className="font-semibold text-gray-800">
                                                            {getCardTypeLabel(card.cardType)}
                                                       </p>
                                                       <p className="text-xs text-gray-400">
                                                            {card.cardNetwork || "LedgerX"}
                                                       </p>
                                                  </div>
                                             </div>
                                        </td>

                                        <td className="px-5 py-4 font-mono text-sm text-gray-600">
                                             {formatCardNumber(card.cardNumberLast4)}
                                        </td>

                                        <td className="px-5 py-4">
                                             <p className="text-sm font-medium text-gray-700">
                                                  {card.account?.accountNumber || "N/A"}
                                             </p>
                                             <p className="text-xs text-gray-400">
                                                  {card.account?.accountType || ""}
                                             </p>
                                        </td>

                                        <td className="px-5 py-4 text-sm text-gray-600">
                                             {formatCardExpiry(
                                                  card.expiryMonth,
                                                  card.expiryYear
                                             )}
                                        </td>

                                        <td className="px-5 py-4">
                                             <CardStatusBadge status={card.status} />
                                        </td>

                                        <td className="px-5 py-4 text-right">
                                             <button
                                                  type="button"
                                                  onClick={() => onSelectCard(card)}
                                                  className="inline-flex items-center gap-2 rounded-lg border border-blue-100 px-3 py-2 text-sm font-medium text-blue-600 transition hover:bg-blue-50"
                                             >
                                                  <Eye size={15} />
                                                  Details
                                             </button>
                                        </td>
                                   </tr>
                              ))}
                         </tbody>
                    </table>
               </div>

               <div className="border-t border-gray-100 px-5 py-3 text-xs text-gray-400">
                    Showing {cards.length} card{cards.length === 1 ? "" : "s"}
               </div>
          </div>
     );
};

export default CardsTable;
