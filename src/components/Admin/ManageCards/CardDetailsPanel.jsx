
import React from "react";
import { X, CreditCard, UserRound, CalendarDays, ShieldCheck } from "lucide-react";
import CardStatusBadge from "./CardStatusBadge";
import CardActions from "./CardActions";

const InfoItem = ({ label, value }) => (
     <div className="rounded-xl border border-gray-100 bg-gray-50 p-3">
          <p className="text-xs text-gray-400">{label}</p>
          <p className="mt-1 break-words text-sm font-semibold text-gray-700">
               {value || "—"}
          </p>
     </div>
);

const CardDetailsPanel = ({
     card,
     loading,
     onClose,
     onRefresh,
}) => {
     if (!card && !loading) return null;

     const user = card?.user;
     const account = card?.account;

     const userName =
          typeof user === "object"
               ? user?.fullName || user?.name || user?.email
               : user;

     const accountNumber =
          typeof account === "object"
               ? account?.accountNumber
               : account;

     const last4 =
          card?.cardNumberLast4 || card?.last4 || card?.cardLast4;

     return (
          <div className="fixed inset-0 z-[100] flex justify-end bg-gray-900/30">
               <button
                    aria-label="Close details panel"
                    onClick={onClose}
                    className="absolute inset-0 cursor-default"
               />

               <aside className="relative z-10 h-full w-full max-w-xl overflow-y-auto bg-white shadow-2xl">
                    <div className="sticky top-0 z-10 flex items-center justify-between border-b border-gray-100 bg-white px-5 py-4">
                         <div>
                              <h2 className="text-lg font-bold text-gray-800">Card Details</h2>
                              <p className="text-xs text-gray-500">Card information and activity</p>
                         </div>

                         <button
                              onClick={onClose}
                              className="rounded-lg bg-gray-100 p-2 text-gray-600 hover:bg-gray-200"
                         >
                              <X size={19} />
                         </button>
                    </div>

                    {loading ? (
                         <div className="space-y-4 p-5">
                              <div className="h-36 animate-pulse rounded-2xl bg-gray-100" />
                              <div className="h-24 animate-pulse rounded-2xl bg-gray-100" />
                              <div className="h-24 animate-pulse rounded-2xl bg-gray-100" />
                         </div>
                    ) : (
                         <div className="space-y-6 p-5">
                              <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-sky-500 p-5 text-white shadow-lg">
                                   <div className="flex items-center justify-between">
                                        <span className="text-sm font-semibold">LEDGERX BANKING</span>
                                        <CreditCard size={25} />
                                   </div>

                                   <p className="mt-9 text-xl font-semibold tracking-[0.2em]">
                                        •••• •••• •••• {last4 || "----"}
                                   </p>

                                   <div className="mt-5 flex items-end justify-between">
                                        <div>
                                             <p className="text-xs text-blue-100">CARD HOLDER</p>
                                             <p className="mt-1 text-sm font-semibold">
                                                  {card?.cardHolderName || userName || "—"}
                                             </p>
                                        </div>

                                        <div className="text-right">
                                             <p className="text-xs text-blue-100">CARD TYPE</p>
                                             <p className="mt-1 text-sm font-semibold">
                                                  {card?.cardType || "DEBIT"}
                                             </p>
                                        </div>
                                   </div>
                              </div>

                              <section>
                                   <div className="mb-3 flex items-center gap-2">
                                        <ShieldCheck size={18} className="text-blue-600" />
                                        <h3 className="font-semibold text-gray-800">Card Status</h3>
                                   </div>

                                   <CardStatusBadge status={card?.status} />
                              </section>

                              <section>
                                   <div className="mb-3 flex items-center gap-2">
                                        <UserRound size={18} className="text-blue-600" />
                                        <h3 className="font-semibold text-gray-800">Cardholder Details</h3>
                                   </div>

                                   <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                        <InfoItem label="Name" value={userName} />
                                        <InfoItem label="Email" value={user?.email} />
                                        <InfoItem label="Mobile" value={user?.mobileNumber || user?.mobile} />
                                        <InfoItem label="User ID" value={user?._id} />
                                   </div>
                              </section>

                              <section>
                                   <div className="mb-3 flex items-center gap-2">
                                        <CreditCard size={18} className="text-blue-600" />
                                        <h3 className="font-semibold text-gray-800">Linked Account</h3>
                                   </div>

                                   <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                        <InfoItem label="Account Number" value={accountNumber} />
                                        <InfoItem label="Account Status" value={account?.status} />
                                        <InfoItem label="Account Type" value={account?.accountType} />
                                   </div>
                              </section>

                              <section>
                                   <div className="mb-3 flex items-center gap-2">
                                        <CalendarDays size={18} className="text-blue-600" />
                                        <h3 className="font-semibold text-gray-800">Card Information</h3>
                                   </div>

                                   <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                        <InfoItem label="Card Network" value={card?.cardNetwork} />
                                        <InfoItem label="Daily Limit" value={card?.settings?.dailyLimit} />
                                        <InfoItem label="Created At" value={card?.createdAt ? new Date(card.createdAt).toLocaleString() : null} />
                                        <InfoItem label="Activated At" value={card?.activatedAt ? new Date(card.activatedAt).toLocaleString() : null} />
                                        <InfoItem label="Closed At" value={card?.closedAt ? new Date(card.closedAt).toLocaleString() : null} />
                                   </div>
                              </section>

                              {card?.blockReason && (
                                   <section className="rounded-xl border border-red-100 bg-red-50 p-4">
                                        <p className="text-sm font-semibold text-red-700">Block Reason</p>
                                        <p className="mt-1 text-sm text-red-600">{card.blockReason}</p>
                                   </section>
                              )}

                              <section className="border-t border-gray-100 pt-5">
                                   <h3 className="mb-3 font-semibold text-gray-800">Admin Actions</h3>
                                   <CardActions card={card} onUpdated={onRefresh} />
                              </section>
                         </div>
                    )}
               </aside>
          </div>
     );
};

export default CardDetailsPanel;
