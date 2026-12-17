
import { useState } from "react";

import {
     Users,
     UserRound,
     Wallet,
     CreditCard,
     ArrowLeftRight,
     ShieldCheck,
     ArrowLeft,
} from "lucide-react";

// Child Modules
import UsersList from "./UsersList/UsersList";
import UserDetails from "./UserDetails/UserDetails";
import UserAccounts from "./UserAccounts/UserAccounts";
import UserActions from "./UserActions/UserActions";
import UserCards from "./UserCards/UserCards";
import UserTransactions from "./UserTransactions/UserTransactions";
import AdminSidebar from "../SideBar/AdminSideBar"


const ManageUsersPage = () => {

     // ==========================================
     // STATES
     // ==========================================

     const [selectedUser, setSelectedUser] = useState(null);

     const [activeTab, setActiveTab] = useState("overview");

     const [usersListKey, setUsersListKey] = useState(0);


     // ==========================================
     // SELECT USER
     // ==========================================

     const handleSelectUser = (user) => {

          setSelectedUser(user);

          // Every newly selected customer opens Overview.
          setActiveTab("overview");

     };


     // ==========================================
     // BACK TO USERS LIST
     // ==========================================

     const handleBackToUsers = () => {

          setSelectedUser(null);

          setActiveTab("overview");

     };


     // ==========================================
     // HANDLE USER UPDATE
     // ==========================================

     const handleUserUpdated = (updatedData) => {

          const updatedStatus =
               updatedData?.status ||
               updatedData?.data?.status ||
               updatedData?.user?.status;

          const updatedUser =
               updatedData?.user ||
               updatedData?.data?.user ||
               updatedData;

          setSelectedUser((previousUser) => {

               if (!previousUser) return previousUser;

               return {
                    ...previousUser,
                    ...(updatedUser && typeof updatedUser === "object"
                         ? updatedUser
                         : {}),
                    ...(updatedStatus
                         ? { status: updatedStatus }
                         : {}),
               };

          });

          // Refresh customer directory after an action.
          setUsersListKey((previous) => previous + 1);

     };


     // ==========================================
     // TABS CONFIGURATION
     // ==========================================

     const tabs = [

          {
               id: "overview",
               label: "Overview",
               icon: UserRound,
          },

          {
               id: "accounts",
               label: "Accounts",
               icon: Wallet,
          },

          {
               id: "actions",
               label: "Actions",
               icon: ShieldCheck,
          },

          {
               id: "cards",
               label: "Cards",
               icon: CreditCard,
          },

          {
               id: "transactions",
               label: "Transactions",
               icon: ArrowLeftRight,
          },

     ];


     // ==========================================
     // SELECTED USER NAME
     // ==========================================

     const getUserName = () => {

          if (!selectedUser) return "Customer";

          if (selectedUser.fullName) {
               return selectedUser.fullName;
          }

          const fullName = [
               selectedUser.firstName,
               selectedUser.lastName,
          ].filter(Boolean).join(" ");

          return fullName ||
               selectedUser.name ||
               selectedUser.email ||
               "Customer";

     };


     // ==========================================
     // RENDER ACTIVE MODULE
     // ==========================================

     const renderActiveModule = () => {

          if (!selectedUser?._id) return null;

          switch (activeTab) {

               case "overview":

                    return (
                         <UserDetails
                              userId={selectedUser._id}
                         />
                    );


               case "accounts":

                    return (
                         <UserAccounts
                              userId={selectedUser._id}
                         />
                    );


               case "actions":

                    return (
                         <UserActions
                              user={selectedUser}
                              onUserUpdated={handleUserUpdated}
                         />
                    );


               case "cards":

                    return (
                         <UserCards
                              userId={selectedUser._id}
                         />
                    );


               case "transactions":

                    return (
                         <UserTransactions
                              userId={selectedUser._id}
                         />
                    );


               default:

                    return null;

          }

     };


     // ==========================================
     // MAIN UI
     // ==========================================


     return (

          <div className="min-h-screen bg-[#f4f7fc]">

               {/* ================================== */}
               {/* ADMIN SIDEBAR */}
               {/* ================================== */}

               <AdminSidebar />


               {/* ================================== */}
               {/* MAIN CONTENT */}
               {/* ================================== */}

               <main className="min-h-screen min-w-0 pl-0 md:pl-64">

                    <div className="space-y-6 p-4 sm:p-6 lg:p-8">


                         {/* ================================== */}
                         {/* PAGE HEADER */}
                         {/* ================================== */}

                         <div>

                              <div className="flex items-center gap-3">

                                   <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600">

                                        <Users size={22} />

                                   </div>

                                   <div>

                                        <h1 className="text-xl font-bold text-slate-800">
                                             Manage Customers
                                        </h1>

                                        <p className="mt-1 text-sm text-slate-500">
                                             Manage customer profiles, accounts, cards and transactions.
                                        </p>

                                   </div>

                              </div>

                         </div>


                         {/* ================================== */}
                         {/* CUSTOMER DIRECTORY */}
                         {/* ================================== */}

                         {!selectedUser && (

                              <UsersList
                                   key={usersListKey}
                                   onSelectUser={handleSelectUser}
                                   selectedUserId={selectedUser?._id}
                              />

                         )}


                         {/* ================================== */}
                         {/* SELECTED CUSTOMER SECTION */}
                         {/* ================================== */}

                         {selectedUser && (

                              <div className="space-y-6">


                                   {/* CUSTOMER HEADER */}

                                   <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">

                                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                                             <div className="flex items-center gap-3">

                                                  <div className="flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full bg-blue-100 text-lg font-bold text-blue-700">

                                                       {selectedUser.profileImage?.url ? (

                                                            <img
                                                                 src={selectedUser.profileImage.url}
                                                                 alt={getUserName()}
                                                                 className="h-full w-full object-cover"
                                                            />

                                                       ) : (

                                                            getUserName()
                                                                 .charAt(0)
                                                                 .toUpperCase()

                                                       )}

                                                  </div>

                                                  <div>

                                                       <h2 className="text-lg font-bold text-slate-800">
                                                            {getUserName()}
                                                       </h2>

                                                       <p className="mt-0.5 text-sm text-slate-500">
                                                            {selectedUser.email || "No email available"}
                                                       </p>

                                                       <p className="mt-1 text-xs text-slate-400">
                                                            Customer ID: {selectedUser._id}
                                                       </p>

                                                  </div>

                                             </div>


                                             <button
                                                  type="button"
                                                  onClick={handleBackToUsers}
                                                  className="inline-flex w-fit items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                                             >

                                                  <ArrowLeft size={16} />

                                                  Back to Customers

                                             </button>

                                        </div>

                                   </div>


                                   {/* ================================== */}
                                   {/* CUSTOMER TABS */}
                                   {/* ================================== */}

                                   <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

                                        <div className="flex gap-1 overflow-x-auto border-b border-slate-200 px-3 pt-3">

                                             {tabs.map((tab) => {

                                                  const Icon = tab.icon;

                                                  const isActive =
                                                       activeTab === tab.id;

                                                  return (

                                                       <button
                                                            key={tab.id}
                                                            type="button"
                                                            onClick={() => setActiveTab(tab.id)}
                                                            className={`inline-flex shrink-0 items-center gap-2 border-b-2 px-4 py-3 text-sm font-semibold transition ${isActive
                                                                      ? "border-blue-600 bg-blue-50/50 text-blue-600"
                                                                      : "border-transparent text-slate-500 hover:bg-slate-50 hover:text-slate-700"
                                                                 }`}
                                                       >

                                                            <Icon size={17} />

                                                            {tab.label}

                                                       </button>

                                                  );

                                             })}

                                        </div>


                                        {/* ACTIVE MODULE CONTENT */}

                                        <div className="p-4 sm:p-6">

                                             {renderActiveModule()}

                                        </div>

                                   </div>

                              </div>

                         )}

                    </div>

               </main>

          </div>

     );


};


export default ManageUsersPage;
