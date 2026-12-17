import React from "react";
import {
     History,
     ShieldCheck,
     UserRound,
     CreditCard,
     Settings,
     FileSearch,
} from "lucide-react";

const auditCategories = [
     {
          title: "Authentication Activity",
          description: "Administrator login, logout and authentication events.",
          icon: ShieldCheck,
     },
     {
          title: "User Management",
          description: "Customer block, unblock and account-related admin actions.",
          icon: UserRound,
     },
     {
          title: "Banking Operations",
          description: "Account, card and transaction-related administrative actions.",
          icon: CreditCard,
     },
     {
          title: "System Configuration",
          description: "Changes to system and administrator settings.",
          icon: Settings,
     },
];

const ActivityLogs = () => {
     return (
          <div className="space-y-6">
               <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-6 flex items-center gap-3">
                         <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                              <History size={22} />
                         </div>
                         <div>
                              <h2 className="text-lg font-bold text-slate-800">
                                   Activity & Audit Logs
                              </h2>
                              <p className="text-sm text-slate-500">
                                   Review administrative actions and system events.
                              </p>
                         </div>
                    </div>

                    <div className="rounded-2xl border border-dashed border-blue-200 bg-blue-50/50 px-5 py-10 text-center">
                         <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white text-blue-600 shadow-sm">
                              <FileSearch size={27} />
                         </div>

                         <h3 className="mt-4 font-bold text-slate-800">
                              Audit Logs Not Available Yet
                         </h3>

                         <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-slate-500">
                              The audit-log API has not been implemented in the backend yet.
                              Once it is available, this section can display administrator
                              actions, timestamps, affected records and activity details.
                         </p>

                         <span className="mt-4 inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold text-amber-700">
                              Backend integration pending
                         </span>
                    </div>
               </div>

               <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                    <h3 className="mb-4 font-bold text-slate-800">
                         Planned Audit Categories
                    </h3>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                         {auditCategories.map((category) => {
                              const Icon = category.icon;

                              return (
                                   <div
                                        key={category.title}
                                        className="flex gap-3 rounded-xl border border-slate-200 p-4"
                                   >
                                        <div className="h-fit rounded-lg bg-slate-100 p-3 text-slate-600">
                                             <Icon size={19} />
                                        </div>

                                        <div>
                                             <p className="text-sm font-semibold text-slate-800">
                                                  {category.title}
                                             </p>
                                             <p className="mt-1 text-xs leading-5 text-slate-500">
                                                  {category.description}
                                             </p>
                                        </div>
                                   </div>
                              );
                         })}
                    </div>
               </div>
          </div>
     );
};

export default ActivityLogs;