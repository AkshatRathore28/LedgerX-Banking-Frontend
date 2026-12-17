
import React from "react";
import { Link, useLocation } from "react-router-dom";
import LedgerXBankingLogo from "../../../../../../Assets/logo2.png";
import "remixicon/fonts/remixicon.css";
import { useAuth } from "../../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const AdminSidebar = ({ isSidebarOpen, setIsSidebarOpen }) => {
     const location = useLocation();
     const { logout, pendingRequestCount } = useAuth();
     const navigate = useNavigate();

     const menuItems = [
          {
               name: "Dashboard",
               icon: "ri-dashboard-fill",
               route: "/admin/dashboard",
          },
          {
               name: "Account Requests",
               icon: "ri-folder-received-line",
               route: "/admin/account-requests",
               badge: true,
          },
          {
               name: "Cash Deposit",
               icon: "ri-money-rupee-circle-line",
               route: "/admin/cash-deposit",
          },
          {
               name: "Manage Users",
               icon: "ri-user-line",
               route: "/admin/manage-users",
          },
          {
               name: "Ledger Entries",
               icon: "ri-arrow-left-right-line",
               route: "/admin/ledger-entries",
          },
          {
               name: "Manage Accounts",
               icon: "ri-bank-card-line",
               route: "/admin/manage-accounts",
          },
          {
               name: "Manage Cards",
               icon: "ri-bank-line",
               route: "/admin/manage-cards",
          },
          {
               name: "Settings",
               icon: "ri-settings-3-line",
               route: "/admin/settings",
          },
     ];

     const handleMenuClick = () => {
          setIsSidebarOpen(false);
     };

     const handleLogout = async () => {
          const success = await logout();

          if (success) {
               navigate("/login", { replace: true });
          }
     };

     return (
          <>
               {/* Mobile Overlay */}
               {isSidebarOpen && (
                    <div
                         onClick={() => setIsSidebarOpen(false)}
                         className="lg:hidden fixed inset-0 bg-black/30 z-40"
                    />
               )}

               {/* Sidebar */}
               <aside
                    className={`
          fixed top-0 left-0 z-50
          flex flex-col
          w-[270px] h-screen
          bg-gradient-to-b from-white to-[#f1f5ff]
          border-r border-[#dce5ff]
          transition-transform duration-300 ease-in-out
          ${isSidebarOpen
                              ? "translate-x-0"
                              : "-translate-x-full lg:translate-x-0"
                         }
        `}
               >
                    {/* Logo */}
                    <div className="h-[105px] shrink-0 flex items-center justify-center px-6 border-b border-[#e5ebfa]">
                         <img
                              src={LedgerXBankingLogo}
                              alt="LedgerX Banking"
                              className="max-w-full max-h-16 object-contain"
                         />
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 flex flex-col justify-between p-4 overflow-y-auto scrollbar-none">
                         <div className="flex flex-col gap-2">
                              {menuItems.map((item) => {
                                   const isActive = location.pathname === item.route;

                                   return (
                                        <Link
                                             to={item.route}
                                             key={item.name}
                                             onClick={handleMenuClick}
                                        >
                                             <div
                                                  className={`
                      flex items-center gap-4
                      w-full px-4 py-3.5
                      rounded-xl text-sm font-medium
                      transition-all duration-200
                      ${isActive
                                                            ? "bg-[#dce8ff] text-blue-700 shadow-sm"
                                                            : "text-[#18254c] hover:bg-blue-50"
                                                       }
                    `}
                                             >
                                                  <i
                                                       className={`${item.icon} text-[23px] ${isActive ? "text-blue-600" : "text-[#69789f]"
                                                            }`}
                                                  />

                                                  <span className="flex-1">{item.name}</span>

                                                  {item.badge && Number(pendingRequestCount) > 0 && (
                                                       <span className="w-6 h-6 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">
                                                            {pendingRequestCount > 99 ? "99+" : pendingRequestCount ?? 0}
                                                       </span>
                                                  )}

                                                  {isActive && (
                                                       <span className="w-1.5 h-5 bg-blue-600 rounded-full" />
                                                  )}
                                             </div>
                                        </Link>
                                   );
                              })}
                         </div>

                         {/* Logout */}
                         <div className="pt-4 border-t border-[#e5ebfa]">
                              <button
                                   onClick={handleLogout}
                                   className="flex items-center gap-4 w-full px-4 py-3 rounded-xl text-sm font-semibold text-red-500 hover:bg-red-50 transition"
                              >
                                   <i className="ri-logout-box-r-line text-[23px]" />
                                   <span>Logout</span>
                              </button>

                              <p className="text-center text-xs text-gray-400 mt-4">
                                   LedgerX Banking © 2026
                              </p>
                         </div>
                    </nav>
               </aside>
          </>
     );
};

export default AdminSidebar;
