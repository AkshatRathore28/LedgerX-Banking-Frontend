
import React, { useEffect, useState } from "react";
import Navbar from "../Navbar/Navbar";
import SideBar from "../SideBar/SideBar";
import GreetMessage from "./GreetMessage";
import AccountsBalance from "./AccountsBalance";
import QuickActions from "./QuickActions";
import AxioxInstance from "../../api/AxioxInstance";
import RecentTransactions from "./RecentTransactions";


const DashboardLayout = () => {
  const [userDetails, setUserDetails] = useState("");
  const [userAccounts, setUserAccounts] = useState([]);
  const [accountDetails, setAccountDetails] = useState([]);

  const handleUserInfo = async () => {
    try {
      const response = await AxioxInstance.get("/users/user-info")
      setUserDetails(response.data.user)
      console.log("user name is : " + userDetails);
    } catch (error) {
      console.log(error);
    }
  }

  const handleUserAccounts = async () => {
    try {
      const response = await AxioxInstance.get("/accounts/getUserAccounts");

      setUserAccounts(response.data.accounts);
      console.log("Users Accounts ", response.data.accounts);

    } catch (error) {
      console.log(error);
    }
  };

  const handleAccountDetails = async () => {
    try {
      const response = await AxioxInstance.get("/accounts/fetchBalance");

      setAccountDetails(response.data.accounts);

      console.log("Account Details:", response.data.accounts);

    } catch (error) {
      console.log("Error:", error.response?.data || error.message);
    }
  };

  useEffect(() => {
    handleUserInfo();
    handleUserAccounts();
    handleAccountDetails();
  }, [])
  return (
    <div
      id="DashboardContainer"
      className="flex min-h-screen w-full bg-gray-50"
    >
      {/* Sidebar */}
      <aside
        id="SideBar"
        className="hidden lg:block w-1/6 min-w-56 shrink-0 h-screen sticky top-0"
      >
        <SideBar />
      </aside>

      {/* Main Dashboard */}
      <div className="flex-1 min-w-0 flex flex-col">

        {/* Navbar */}
        <header className="h-20 shrink-0 bg-white border-b border-gray-100 shadow-sm flex items-center px-4 sm:px-6">
          <Navbar userDetails={userDetails} />
        </header>

        {/* Main Content */}
        <main
          id="MainContent"
          className="flex-1 min-w-0 p-3 sm:p-4 lg:p-5 grid grid-cols-1 xl:grid-cols-3 gap-4"
        >

          {/* Left Section */}
          <section
            id="MainContentLeft"
            className="xl:col-span-2 min-w-0 flex flex-col gap-4"
          >

            {/* Greeting */}
            <div className="min-h-28 sm:min-h-32 rounded-2xl shadow-sm overflow-hidden">
              <GreetMessage userDetails={userDetails} />
            </div>

            {/* Accounts */}
            <div className="min-w-0">
              <AccountsBalance userAccounts={userAccounts} accountDetails={accountDetails} />
            </div>

            {/* Recent Transactions */}
            <div className="min-h-72 flex-1 rounded-2xl bg-white border border-gray-100 shadow-sm overflow-auto">
              <RecentTransactions accountDetails={accountDetails} />
            </div>

          </section>

          {/* Right Section */}
          <aside
            id="MainContentRight"
            className="min-w-0 flex flex-col gap-4"
          >

            {/* Quick Actions */}
            <div className="shrink-1 h-[55%]">
              <QuickActions />
            </div>

            {/* Advertisement */}
            <div className="min-h-64 xl:flex-1 bg-white border border-gray-100 shadow-sm rounded-2xl p-4">
              <div className="mt-5 p-4 rounded-xl
                        bg-gradient-to-br from-[#dceaff] to-[#bcd5ff] text-center ">

                <div className="w-11 h-11 mx-auto mb-3
                            rounded-xl bg-blue-600 text-white
                            flex items-center justify-center shadow-md">
                  <i className="ri-shield-check-fill text-2xl" />
                </div>

                <h3 className="text-sm font-bold text-[#102752]">
                  LedgerX Banking
                </h3>

                <p className="text-xs text-[#34446d] mt-1">
                  Secure. Reliable. Together.
                </p>
              </div>
            </div>

          </aside>

        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
