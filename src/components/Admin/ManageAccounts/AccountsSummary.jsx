
import {
     Wallet,
     ShieldCheck,
     ShieldAlert,
     Ban,
} from "lucide-react";

const summaryConfig = [
     {
          key: "total",
          title: "Total Accounts",
          icon: Wallet,
          iconStyle: "bg-blue-50 text-blue-600",
     },
     {
          key: "active",
          title: "Active Accounts",
          icon: ShieldCheck,
          iconStyle: "bg-green-50 text-green-600",
     },
     {
          key: "restricted",
          title: "Debit Restricted",
          icon: ShieldAlert,
          iconStyle: "bg-orange-50 text-orange-600",
     },
     {
          key: "blocked",
          title: "Blocked Accounts",
          icon: Ban,
          iconStyle: "bg-red-50 text-red-600",
     },
];

function AccountsSummary({ summary = {}, loading = false }) {
     return (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
               {summaryConfig.map((item) => {
                    const Icon = item.icon;

                    return (
                         <div
                              key={item.key}
                              className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                         >
                              <div className="flex items-center justify-between gap-3">
                                   <div>
                                        <p className="text-sm font-medium text-gray-500">
                                             {item.title}
                                        </p>

                                        <h3 className="mt-2 text-2xl font-bold text-gray-800">
                                             {loading ? (
                                                  <span className="inline-block h-7 w-12 animate-pulse rounded bg-gray-100" />
                                             ) : (
                                                  Number(summary[item.key] || 0).toLocaleString("en-IN")
                                             )}
                                        </h3>
                                   </div>

                                   <div className={`rounded-xl p-3 ${item.iconStyle}`}>
                                        <Icon size={23} />
                                   </div>
                              </div>
                         </div>
                    );
               })}
          </div>
     );
}

export default AccountsSummary;
