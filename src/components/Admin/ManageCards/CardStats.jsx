
import React from "react";
import {
     CreditCard,
     CheckCircle,
     Clock,
     Lock,
     XCircle,
     Ban,
} from "lucide-react";

const StatCard = ({ title, value, icon: Icon, color }) => (
     <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-3">
               <div>
                    <p className="text-sm font-medium text-gray-500">{title}</p>
                    <h3 className="mt-2 text-2xl font-bold text-gray-800">
                         {Number(value || 0).toLocaleString("en-IN")}
                    </h3>
               </div>

               <div className={`rounded-xl p-3 ${color}`}>
                    <Icon size={23} />
               </div>
          </div>
     </div>
);

const CardStats = ({ stats = {}, loading = false }) => {
     const data = stats?.data || stats?.stats || stats;

     const getCount = (...keys) => {
          for (const key of keys) {
               if (data?.[key] !== undefined) return data[key];
               if (data?.statusCounts?.[key] !== undefined) {
                    return data.statusCounts[key];
               }
               if (data?.counts?.[key] !== undefined) {
                    return data.counts[key];
               }
          }
          return 0;
     };

     const cards = [
          {
               title: "Total Cards",
               value: getCount("totalCards", "total"),
               icon: CreditCard,
               color: "bg-blue-50 text-blue-600",
          },
          {
               title: "Active Cards",
               value: getCount("active", "ACTIVE", "activeCards"),
               icon: CheckCircle,
               color: "bg-green-50 text-green-600",
          },
          {
               title: "Requested",
               value: getCount("requested", "REQUESTED", "requestedCards"),
               icon: Clock,
               color: "bg-amber-50 text-amber-600",
          },
          {
               title: "Frozen",
               value: getCount("frozen", "FROZEN", "frozenCards"),
               icon: Lock,
               color: "bg-cyan-50 text-cyan-600",
          },
          {
               title: "Blocked",
               value: getCount("blocked", "BLOCKED", "blockedCards"),
               icon: Ban,
               color: "bg-red-50 text-red-600",
          },
          {
               title: "Pending Closure",
               value: getCount(
                    "pendingClosureRequests",
                    "pendingClosures",
                    "pending"
               ),
               icon: XCircle,
               color: "bg-purple-50 text-purple-600",
          },
     ];

     if (loading) {
          return (
               <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {cards.map((card) => (
                         <div
                              key={card.title}
                              className="h-28 animate-pulse rounded-2xl bg-gray-100"
                         />
                    ))}
               </div>
          );
     }

     return (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
               {cards.map((card) => (
                    <StatCard key={card.title} {...card} />
               ))}
          </div>
     );
};

export default CardStats;
