import React from "react";
import {
     UserRound,
     Shield,
     MonitorSmartphone,
     Bell,
     Palette,
     History,
     ChevronRight,
} from "lucide-react";

const sections = [
     {
          id: "profile",
          label: "Profile Settings",
          description: "Personal information",
          icon: UserRound,
     },
     {
          id: "security",
          label: "Password & Security",
          description: "Password management",
          icon: Shield,
     },
     {
          id: "sessions",
          label: "Session Management",
          description: "Customer login sessions",
          icon: MonitorSmartphone,
     },
     {
          id: "notifications",
          label: "Notifications",
          description: "Notification preferences",
          icon: Bell,
     },
     {
          id: "appearance",
          label: "Appearance",
          description: "Display preferences",
          icon: Palette,
     },
     {
          id: "activity",
          label: "Activity & Audit Logs",
          description: "Administrative activity",
          icon: History,
     },
];

const SettingsSidebar = ({ activeSection, setActiveSection }) => {
     return (
          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
               <h2 className="px-3 pb-3 pt-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                    Settings Menu
               </h2>

               <div className="space-y-1">
                    {sections.map((section) => {
                         const Icon = section.icon;
                         const active = activeSection === section.id;

                         return (
                              <button
                                   key={section.id}
                                   type="button"
                                   onClick={() => setActiveSection(section.id)}
                                   className={`flex w-full items-center gap-3 rounded-xl p-3 text-left transition ${active
                                             ? "bg-blue-50 text-blue-700"
                                             : "text-slate-600 hover:bg-slate-50"
                                        }`}
                              >
                                   <div
                                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${active
                                                  ? "bg-blue-100 text-blue-600"
                                                  : "bg-slate-100 text-slate-500"
                                             }`}
                                   >
                                        <Icon size={19} />
                                   </div>

                                   <div className="min-w-0 flex-1">
                                        <p className="text-sm font-semibold">{section.label}</p>
                                        <p className="mt-0.5 text-xs text-slate-400">
                                             {section.description}
                                        </p>
                                   </div>

                                   <ChevronRight size={16} className="shrink-0 opacity-50" />
                              </button>
                         );
                    })}
               </div>
          </aside>
     );
};

export default SettingsSidebar;