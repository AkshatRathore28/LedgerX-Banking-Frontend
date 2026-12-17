
import React from "react";
import { Eye, CreditCard } from "lucide-react";
import CardStatusBadge from "./CardStatusBadge";
import CardActions from "./CardActions";

const getUserName = (user) => {
     if (!user) return "—";
     if (typeof user === "string") return user;
     return user.fullName || user.name || user.firstName || user.email || "—";
};

const getAccountNumber = (account) => {
     if (!account) return "—";
     if (typeof account === "string") return account;
     return account.accountNumber || account._id || "—";
};

const CardsTable = ({
     cards = [],
     loading,
     onView,
     onRefresh,
}) => {
     if (loading) {
          return (
               <div className="space-y-3 rounded-2xl border border-gray-100 bg-white p-5">
                    {[1, 2, 3, 4].map((item) => (
                         <div
                              key={item}
                              className="h-14 animate-pulse rounded-lg bg-gray-100"
                         />
                    ))}
               </div>
          );
     }

     if (!cards.length) {
          return (
               <div className="rounded-2xl border border-gray-100 bg-white px-5 py-14 text-center shadow-sm">
                    <CreditCard size={36} className="mx-auto text-gray-300" />
                    <h3 className="mt-3 font-semibold text-gray-700">No cards found</h3>
                    <p className="mt-1 text-sm text-gray-500">
                         Cards matching your filters will appear here.
                    </p>
               </div>
          );
     }

     return (
          <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
               <div className="overflow-x-auto">
                    <table className="w-full min-w-[950px] text-left">
                         <thead className="bg-gray-50">
                              <tr className="text-xs uppercase tracking-wide text-gray-500">
                                   <th className="px-5 py-4 font-semibold">Card</th>
                                   <th className="px-5 py-4 font-semibold">Cardholder</th>
                                   <th className="px-5 py-4 font-semibold">Account</th>
                                   <th className="px-5 py-4 font-semibold">Type</th>
                                   <th className="px-5 py-4 font-semibold">Status</th>
                                   <th className="px-5 py-4 font-semibold">Actions</th>
                              </tr>
                         </thead>

                         <tbody className="divide-y divide-gray-100">
                              {cards.map((card) => {
                                   const last4 =
                                        card.cardNumberLast4 || card.last4 || card.cardLast4 || "----";

                                   return (
                                        <tr key={card._id} className="transition hover:bg-blue-50/40">
                                             <td className="px-5 py-4">
                                                  <div className="flex items-center gap-3">
                                                       <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                                                            <CreditCard size={19} />
                                                       </div>
                                                       <div>
                                                            <p className="text-sm font-semibold text-gray-800">
                                                                 •••• {last4}
                                                            </p>
                                                            <p className="text-xs text-gray-400">
                                                                 {card.cardNetwork || "LedgerX"}
                                                            </p>
                                                       </div>
                                                  </div>
                                             </td>

                                             <td className="px-5 py-4">
                                                  <p className="text-sm font-semibold text-gray-700">
                                                       {card.cardHolderName || getUserName(card.user)}
                                                  </p>
                                                  <p className="text-xs text-gray-400">
                                                       {card.user?.email || ""}
                                                  </p>
                                             </td>

                                             <td className="px-5 py-4 text-sm text-gray-600">
                                                  {getAccountNumber(card.account)}
                                             </td>

                                             <td className="px-5 py-4 text-sm text-gray-600">
                                                  {card.cardType || "DEBIT"}
                                             </td>

                                             <td className="px-5 py-4">
                                                  <CardStatusBadge status={card.status} />
                                             </td>

                                             <td className="px-5 py-4">
                                                  <div className="flex items-center gap-3">
                                                       <button
                                                            onClick={() => onView(card._id)}
                                                            title="View details"
                                                            className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                                                       >
                                                            <Eye size={17} />
                                                       </button>

                                                       <CardActions card={card} onUpdated={onRefresh} />
                                                  </div>
                                             </td>
                                        </tr>
                                   );
                              })}
                         </tbody>
                    </table>
               </div>
          </div>
     );
};

export default CardsTable;
