
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "remixicon/fonts/remixicon.css";
import { useAuth } from "../../../context/AuthContext";
import AxiosInstance from "../../../api/AxioxInstance";

const AdminNavbar = () => {

     const [showProfileMenu, setShowProfileMenu] = useState(false);
     const [showNotifications, setShowNotifications] = useState(false);
     const [profileImage, setProfileImage] = useState(null);

     const navigate = useNavigate();

     const {
          user,
          logout,
          pendingRequestCount
     } = useAuth();

     const adminName = user?.name || "Admin";

     const adminInitials = adminName
          .trim()
          .split(/\s+/)
          .map((word) => word[0])
          .slice(0, 2)
          .join("")
          .toUpperCase();

     // Fetch Admin Profile Image
     useEffect(() => {

          const fetchProfileImage = async () => {

               try {

                    const response = await AxiosInstance.get(
                         "/users/fetch-profile-image"
                    );

                    const imageUri = response.data?.profileImage?.uri;

                    setProfileImage(imageUri || null);

               } catch (error) {

                    console.error(
                         "Fetch Admin Profile Image Error:",
                         error.response?.data || error
                    );

                    setProfileImage(null);
               }
          };

          fetchProfileImage();

     }, []);

     // Logout
     const handleLogout = async () => {

          const success = await logout();

          if (success) {
               setShowProfileMenu(false);
               navigate("/login", { replace: true });
          }
     };

     // View Profile
     const handleViewProfile = () => {
          setShowProfileMenu(false);
          navigate("/admin/settings");
     };

     // View Account Requests
     const handleViewRequests = () => {
          setShowNotifications(false);
          navigate("/admin/account-requests");
     };

     return (
          <header className="h-[86px] w-full bg-white/95 border-b border-[#dce5ff]
        flex items-center justify-between px-5 md:px-8 gap-4 sticky top-0 z-30">

               {/* Search Bar */}
               <div className="relative w-full max-w-[420px]">

                    <i className="ri-search-line absolute left-4 top-1/2
                -translate-y-1/2 text-xl text-[#53658f]" />

                    <input
                         type="text"
                         placeholder="Search users, accounts, or requests..."
                         className="w-full h-[48px] pl-12 pr-4 rounded-xl
                    border border-[#d5e0ff] bg-[#f5f7ff]
                    text-sm text-[#18254c] placeholder:text-[#65749a]
                    outline-none transition
                    focus:border-blue-400 focus:ring-4 focus:ring-blue-50"
                    />

               </div>

               {/* Right Section */}
               <div className="flex items-center gap-4 md:gap-6 shrink-0">

                    {/* Notifications */}
                    <div className="relative">

                         <button
                              onClick={() => {
                                   setShowNotifications(!showNotifications);
                                   setShowProfileMenu(false);
                              }}
                              className="relative text-[#53658f] hover:text-blue-600
                        transition-colors"
                              aria-label="Notifications"
                         >
                              <i className="ri-notification-3-line text-[25px]" />

                              {Number(pendingRequestCount) > 0 && (
                                   <span className="absolute -top-2 -right-2 min-w-5 h-5 px-1
                        rounded-full bg-red-500 text-white text-[10px]
                        font-semibold flex items-center justify-center">
                                        {pendingRequestCount > 99
                                             ? "99+"
                                             : pendingRequestCount}
                                   </span>
                              )}
                         </button>

                         {showNotifications && (
                              <div className="absolute right-0 top-12 w-72 bg-white
                        rounded-xl shadow-xl border border-gray-100 p-4 z-50">

                                   <h3 className="font-semibold text-[#102752]">
                                        Notifications
                                   </h3>

                                   <div className="mt-3 py-3 border-t border-gray-100">

                                        {Number(pendingRequestCount) > 0 ? (
                                             <>
                                                  <p className="text-sm text-gray-700">
                                                       You have {pendingRequestCount} pending account requests.
                                                  </p>

                                                  <button
                                                       onClick={handleViewRequests}
                                                       className="text-sm text-blue-600 font-medium mt-3 hover:underline"
                                                  >
                                                       View Account Requests
                                                  </button>
                                             </>
                                        ) : (
                                             <p className="text-sm text-gray-500">
                                                  No pending account requests.
                                             </p>
                                        )}

                                   </div>

                              </div>
                         )}

                    </div>

                    {/* Divider */}
                    <div className="h-9 w-px bg-[#dce5ff]" />

                    {/* Admin Profile */}
                    <div className="relative">

                         <button
                              onClick={() => {
                                   setShowProfileMenu(!showProfileMenu);
                                   setShowNotifications(false);
                              }}
                              className="flex items-center gap-2.5"
                         >

                              {/* Profile Photo */}
                              <div className="w-10 h-10 rounded-full bg-blue-600
                        text-white flex items-center justify-center
                        font-semibold text-sm shadow-sm overflow-hidden">

                                   {profileImage ? (
                                        <img
                                             src={profileImage}
                                             alt="Admin Profile"
                                             className="w-full h-full object-cover"
                                             onError={() => setProfileImage(null)}
                                        />
                                   ) : (
                                        adminInitials
                                   )}

                              </div>

                              <span className="hidden sm:block text-sm
                        font-medium text-[#102752]">
                                   {adminName}
                              </span>

                              <i className="ri-arrow-down-s-line text-lg text-[#53658f]" />

                         </button>

                         {/* Profile Dropdown */}
                         {showProfileMenu && (
                              <div className="absolute right-0 top-14 w-48
                        bg-white rounded-xl shadow-xl border border-gray-100
                        py-2 z-50">

                                   <button
                                        onClick={handleViewProfile}
                                        className="w-full px-4 py-2.5 flex items-center
                                gap-3 text-sm text-gray-700 hover:bg-blue-50"
                                   >
                                        <i className="ri-user-line text-lg" />
                                        View Profile
                                   </button>

                                   <button
                                        onClick={handleLogout}
                                        className="w-full px-4 py-2.5 flex items-center
                                gap-3 text-sm text-red-500 hover:bg-red-50"
                                   >
                                        <i className="ri-logout-box-r-line text-lg" />
                                        Logout
                                   </button>

                              </div>
                         )}

                    </div>

               </div>

          </header>
     );
};

export default AdminNavbar;
