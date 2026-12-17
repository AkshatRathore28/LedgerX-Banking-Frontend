
import { X, CreditCard } from "lucide-react";
import CardStatusBadge from "../CardsTable/CardStatusBadge";
import CardInfo from "./CardInfo";

const CardDetails = ({ card, onClose }) => {
     if (!card) return null;

     return (
          <section className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
               <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
                    <div className="flex items-center gap-3">
                         <div className="rounded-xl bg-blue-50 p-2.5 text-blue-600">
                              <CreditCard size={20} />
                         </div>

                         <div>
                              <h3 className="font-semibold text-gray-800">
                                   Card Details
                              </h3>
                              <p className="text-xs text-gray-400">
                                   Detailed card information
                              </p>
                         </div>
                    </div>

                    <div className="flex items-center gap-3">
                         <CardStatusBadge status={card.status} />

                         <button
                              type="button"
                              onClick={onClose}
                              aria-label="Close card details"
                              className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                         >
                              <X size={18} />
                         </button>
                    </div>
               </div>

               <div className="p-5">
                    <CardInfo card={card} />
               </div>

               {card.adminRemark && (
                    <div className="mx-5 mb-5 rounded-xl border border-blue-100 bg-blue-50/60 p-4">
                         <p className="text-xs font-semibold uppercase tracking-wide text-blue-600">
                              Admin Remark
                         </p>
                         <p className="mt-1 text-sm text-gray-700">
                              {card.adminRemark}
                         </p>
                    </div>
               )}
          </section>
     );
};

export default CardDetails;
