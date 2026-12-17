
import React, { useState } from "react";
import AdminSidebar from "../SideBar/AdminSideBar";

import SettingsNavbar from "./SettingsNavbar";
import SettingsSidebar from "./SettingsSidebar";

import ProfileSettings from "./ProfileSettings/ProfileSettings";
import SecuritySettings from "./SecuritySettings/SecuritySettings";
import SessionManagement from "./SessionManagement/SessionManagement";
import NotificationSettings from "./NotificationSettings/NotificationSettings";
import AppearanceSettings from "./AppearanceSettings/AppearanceSettings";
import ActivityLogs from "./ActivityLogs/ActivityLogs";

const SettingsPage = () => {
     const [activeSection, setActiveSection] = useState("profile");

     const renderSection = () => {
          switch (activeSection) {
               case "profile":
                    return <ProfileSettings />;

               case "security":
                    return <SecuritySettings />;

               case "sessions":
                    return <SessionManagement />;

               case "notifications":
                    return <NotificationSettings />;

               case "appearance":
                    return <AppearanceSettings />;

               case "activity":
                    return <ActivityLogs />;

               default:
                    return <ProfileSettings />;
          }
     };

     return (
          <div className="flex min-h-screen bg-[#f4f7fc]">
               <AdminSidebar />

               {/* Main Content */}
               <main className="ml-64 min-w-0 w-[calc(100%-16rem)] flex-1">

                    <SettingsNavbar />

                    <div className="p-4 sm:p-6 lg:p-8">

                         <div className="mb-7">
                              <p className="text-sm font-medium text-blue-600">
                                   ADMINISTRATION
                              </p>

                              <h1 className="mt-1 text-2xl font-bold text-slate-800 sm:text-3xl">
                                   Settings
                              </h1>

                              <p className="mt-2 text-sm text-slate-500">
                                   Manage your administrator account, security and preferences.
                              </p>
                         </div>

                         <div className="grid grid-cols-1 gap-6 xl:grid-cols-[250px_minmax(0,1fr)]">

                              <SettingsSidebar
                                   activeSection={activeSection}
                                   setActiveSection={setActiveSection}
                              />

                              <section className="min-w-0">
                                   {renderSection()}
                              </section>

                         </div>
                    </div>
               </main>
          </div>
     );
};

export default SettingsPage;
