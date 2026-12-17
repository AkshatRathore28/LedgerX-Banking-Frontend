
import React from "react";
import {
     UserRound,
     Mail,
     Phone,
     CreditCard,
     Wallet,
     CalendarDays,
     CheckCircle2,
} from "lucide-react";

const CustomerAccountDetails = ({ account }) => {
     if (!account) return null;

     const customer = account.user || account.customer || {};

     const formatDate = (date) => {
          if (!date) return "N/A";

          return new Date(date).toLocaleDateString("en-IN", {
               day: "2-digit",
               month: "short",
               year: "numeric",
          });
     };

     const details = [
          {
               label: "Customer Name",
               value: customer.name || account.userName || "N/A",
               icon: UserRound,
          },
          {
               label: "Email Address",
               value: customer.email || account.email || "N/A",
               icon: Mail,
          },
          {
               label: "Mobile Number",
               value: customer.mobile || account.mobile || "N/A",
               icon: Phone,
          },
          {
               label: "Account Number",
               value: account.accountNumber || account.accountNo || "N/A",
               icon: CreditCard,
          },
          {
               label: "Account Type",
               value: account.accountType || "N/A",
               icon: Wallet,
          },
          {
               label: "Created On",
               value: formatDate(account.createdAt),
               icon: CalendarDays,
          },
     ];

     const balance = Number(account.balance || 0);

     return (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
               <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                    <div>
                         <h2 className="text-lg font-bold text-slate-800">
                              Customer Account Details
                         </h2>
                         <p className="mt-1 text-sm text-slate-500">
                              Verify the customer details before depositing cash.
                         </p>
                    </div>

                    <span
                         className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${account.status === "ACTIVE"
                                   ? "bg-green-50 text-green-700"
                                   : "bg-red-50 text-red-700"
                              }`}
                    >
                         <CheckCircle2 size={14} />
                         {account.status || "UNKNOWN"}
                    </span>
               </div>

               <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {details.map((item) => {
                         const Icon = item.icon;

                         return (
                              <div
                                   key={item.label}
                                   className="rounded-xl border border-slate-100 bg-[#f8faff] p-4"
                              >
                                   <div className="mb-2 flex items-center gap-2 text-slate-400">
                                        <Icon size={17} />
                                        <span className="text-xs font-medium">{item.label}</span>
                                   </div>

                                   <p className="break-words text-sm font-semibold text-slate-700">
                                        {item.value}
                                   </p>
                              </div>
                         );
                    })}
               </div>

               <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50 p-4">
                    <div className="flex items-center justify-between gap-3">
                         <div>
                              <p className="text-sm font-medium text-blue-700">
                                   Available Balance
                              </p>
                              <p className="mt-1 text-2xl font-bold text-slate-800">
                                   ₹{balance.toLocaleString("en-IN", {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2,
                                   })}
                              </p>
                         </div>

                         <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white text-blue-600">
                              <Wallet size={23} />
                         </div>
                    </div>
               </div>
          </div>
     );
};

export default CustomerAccountDetails;
