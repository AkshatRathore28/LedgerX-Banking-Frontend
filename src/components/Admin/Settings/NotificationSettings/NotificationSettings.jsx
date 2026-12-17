import React, { useState } from "react";
import { Bell, Mail, MessageSquare, CreditCard, ShieldAlert } from "lucide-react";

const initialPreferences = [
     {
          id: "email",
          title: "Email Notifications",
          description: "Receive important updates through email.",
          icon: Mail,
          enabled: true,
     },
     {
          id: "sms",
          title: "SMS Notifications",
          description: "Receive important updates through SMS.",
          icon: MessageSquare,
          enabled: false,
     },
     {
          id: "transactions",
          title: "Transaction Alerts",
          description: "Notifications about banking transactions.",
          icon: CreditCard,
          enabled: true,
     },
     {
          id: "security",
          title: "Security Alerts",
          description: "Alerts for suspicious or security-related activity.",
          icon: ShieldAlert,
          enabled: true,
     },
];

const NotificationSettings = () => {
     const [preferences, setPreferences] = useState(initialPreferences);

     const togglePreference = (id) => {
          setPreferences((prev) =>
               prev.map((item) =>
                    item.id === id ? { ...item, enabled: !item.enabled } : item
               )
          );
     };

     return (
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
               <div className="mb-6 flex items-center gap-3">
                    <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                         <Bell size={22} />
                    </div>
                    <div>
                         <h2 className="text-lg font-bold text-slate-800">
                              Notification Preferences
                         </h2>
                         <p className="text-sm text-slate-500">
                              Choose which notifications you want to receive.
                         </p>
                    </div>
               </div>

               <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-700">
                    These preferences are currently UI-only. They are not saved to the
                    backend yet.
               </div>

               <div className="space-y-3">
                    {preferences.map((item) => {
                         const Icon = item.icon;

                         return (
                              <div
                                   key={item.id}
                                   className="flex items-center justify-between gap-4 rounded-xl border border-slate-200 p-4"
                              >
                                   <div className="flex min-w-0 items-center gap-3">
                                        <div className="rounded-xl bg-slate-100 p-3 text-slate-600">
                                             <Icon size={19} />
                                        </div>
                                        <div>
                                             <p className="text-sm font-semibold text-slate-800">
                                                  {item.title}
                                             </p>
                                             <p className="mt-1 text-xs text-slate-500">
                                                  {item.description}
                                             </p>
                                        </div>
                                   </div>

                                   <button
                                        type="button"
                                        role="switch"
                                        aria-checked={item.enabled}
                                        onClick={() => togglePreference(item.id)}
                                        className={`relative h-6 w-11 shrink-0 rounded-full transition ${item.enabled ? "bg-blue-600" : "bg-slate-300"
                                             }`}
                                   >
                                        <span
                                             className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${item.enabled ? "left-6" : "left-1"
                                                  }`}
                                        />
                                   </button>
                              </div>
                         );
                    })}
               </div>
          </div>
     );
};

export default NotificationSettings;