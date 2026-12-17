
import React, { useState } from "react";

import AdminSidebar from "../SideBar/AdminSideBar";
import AdminNavbar from "../Nav Bar/AdminNavBar";

import WelcomeSection from "./WelcomeSection";
import StatsCards from "./StatsCards";
import OverviewAnalytics from "./OverviewAnalytics";
import AccountRequests from "./AccountRequests";
import RecentLedgerEntries from "./RecentLedgerEntries";
import AdminPromoPanel from "./AdminPromoPanel";

const AdminDashboard = () => {
     const [isSidebarOpen, setIsSidebarOpen] = useState(false);

     return (
          <div className="h-screen overflow-hidden bg-[#f4f7fc]">
               {/* Sidebar */}
               <AdminSidebar
                    isSidebarOpen={isSidebarOpen}
                    setIsSidebarOpen={setIsSidebarOpen}
               />

               {/* Dashboard Content */}
               <div className="h-screen min-w-0 lg:ml-[270px] flex flex-col">

                    {/* Navbar */}
                    <div className="fixed top-0 right-0 left-0 z-30 lg:left-[270px]">
                         <AdminNavbar setIsSidebarOpen={setIsSidebarOpen} />
                    </div>

                    {/* Main Content */}
                    <main className="mt-16 flex-1 overflow-y-auto overflow-x-hidden p-5 md:p-8">

                         <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">

                              {/* Full Width Sections */}
                              <div className="xl:col-span-2">
                                   <WelcomeSection />
                              </div>

                              <div className="xl:col-span-2">
                                   <StatsCards />
                              </div>

                              {/* Two Column Sections */}
                              <OverviewAnalytics />

                              <AccountRequests />

                              <RecentLedgerEntries />

                              <AdminPromoPanel />

                         </div>

                    </main>
               </div>
          </div>
     );
};

export default AdminDashboard;
