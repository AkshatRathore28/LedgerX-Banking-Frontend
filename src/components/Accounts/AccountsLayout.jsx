import React, { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import SideBar from "../SideBar/SideBar";
import Navbar from "../Navbar/Navbar";
import AxiosInstance from "../../api/AxioxInstance";
// import fetchTransactions from "../../hooks/fetchTransactions";

import {
     Wallet,
     Building2,
     ArrowUpRight,
     ArrowDownLeft,
     ArrowRight,
     CreditCard,
     CalendarDays,
     Hash,
     UserRound,
     BadgeCheck,
     Clock,
     RefreshCw,
     Plus,
} from "lucide-react";

const AccountsLayout = () => {
     const navigate = useNavigate();

     const [accounts, setAccounts] = useState([]);
     const [selectedAccountId, setSelectedAccountId] = useState("");

     const [loading, setLoading] = useState(true);
     const [error, setError] = useState("");

     const [accountBalances, setAccountBalances] = useState({});
     const [balanceLoading, setBalanceLoading] = useState({});

     const [transactions, setTransactions] = useState([]);
     const [transactionsLoading, setTransactionsLoading] = useState(false);
     const [transactionsError, setTransactionsError] = useState("");


     // console.log("Accounts ===============> ", accounts.length);
     // Fetch User Accounts
     const handleUserAccounts = async () => {
          try {
               setLoading(true);
               setError("");

               const response = await AxiosInstance.get(
                    "/accounts/getUserAccounts"
               );

               const accountList = Array.isArray(response.data)
                    ? response.data
                    : response.data?.accounts || [];

               console.log("All Accounts:", accountList);

               setAccounts(accountList);

               // Select first account initially
               if (accountList.length > 0) {
                    console.log("Account LIst : ", accountList.length);
                    setSelectedAccountId((previousId) => {
                         const accountStillExists = accountList.some(
                              (account) => account._id === previousId
                         );

                         return accountStillExists
                              ? previousId
                              : accountList[0]._id;
                    });
               } else {
                    setSelectedAccountId("");
               }

          } catch (error) {
               console.error("Error fetching accounts:", error);

               setError(
                    error.response?.data?.message ||
                    "Unable to fetch accounts."
               );
          } finally {
               setLoading(false);
          }
     };

     useEffect(() => {
          handleUserAccounts();
     }, []);

     // Find Selected Account
     const selectedAccount = useMemo(() => {
          return accounts.find(
               (account) => account._id === selectedAccountId
          ) || null;
     }, [accounts, selectedAccountId]);

     // Identify Savings and Current Accounts
     const savingsAccount = accounts.find(
          (account) => account.accountType === "SAVING"
     );

     const currentAccount = accounts.find(
          (account) => account.accountType === "CURRENT"
     );

     // Mask Account Number
     const maskAccountNumber = (number) => {
          if (!number) return "Not Available";

          const value = String(number);
          return `•••• •••• ${value.slice(-4)}`;
     };

     // Format Currency
     const formatCurrency = (amount, currency = "INR") => {
          return new Intl.NumberFormat("en-IN", {
               style: "currency",
               currency,
               maximumFractionDigits: 2,
          }).format(Number(amount || 0));
     };

     // Fetch Individual Account Balance
     const fetchAccountBalance = async (accountId) => {
          try {
               setBalanceLoading((prev) => ({
                    ...prev,
                    [accountId]: true,
               }));

               const response = await AxiosInstance.get(
                    `/accounts/fetchBalance/${accountId}`
               );

               console.log(
                    `Balance Response (${accountId}):`,
                    response.data
               );

               const balance = response.data.balance;

               setAccountBalances((prev) => ({
                    ...prev,
                    [accountId]: balance,
               }));

          } catch (error) {
               console.error(
                    `Error fetching balance for ${accountId}:`,
                    error
               );
          } finally {
               setBalanceLoading((prev) => ({
                    ...prev,
                    [accountId]: false,
               }));
          }
     };

     // Fetch balances whenever accounts are loaded
     useEffect(() => {
          if (!accounts.length) return;

          accounts.forEach((account) => {
               fetchAccountBalance(account._id);
          });
     }, [accounts]);

     // Fetch Transactions According to Selected Account
     useEffect(() => {
          if (!selectedAccountId) {
               setTransactions([]);
               return;
          }

          const fetchTransactions = async () => {
               try {
                    setTransactionsLoading(true);
                    setTransactionsError("");

                    const response = await AxiosInstance.get(
                         "/transactions",
                         {
                              params: {
                                   accountId: selectedAccountId,
                              },
                         }
                    );

                    console.log(
                         "Selected Account Transactions:",
                         response.data
                    );

                    const transactionList = Array.isArray(response.data)
                         ? response.data
                         : response.data?.transactions || [];

                    setTransactions(transactionList);

               } catch (error) {
                    console.error(
                         "Error fetching account transactions:",
                         error
                    );

                    setTransactions([]);
                    setTransactionsError(
                         error.response?.data?.message ||
                         "Unable to fetch transactions."
                    );
               } finally {
                    setTransactionsLoading(false);
               }
          };

          fetchTransactions();
     }, [selectedAccountId]);

     // Show Only Latest 5 Transactions
     const filteredTransactions = useMemo(() => {
          return transactions.slice(0, 5);
     }, [transactions]);

     // Account Card Component
     const AccountCard = ({ account, type }) => {
          const isSavings = type === "savings";

          const isSelected =
               selectedAccountId === account._id;

          const Icon = isSavings ? Wallet : Building2;

          return (
               <button
                    type="button"
                    onClick={() => {
                         setSelectedAccountId(account._id);
                    }}
                    className={`text-left w-full min-h-48 rounded-2xl border p-5 sm:p-6 transition-all duration-200
                    ${isSelected
                              ? "border-blue-500 ring-2 ring-blue-100 shadow-md"
                              : "border-gray-100 hover:border-blue-200 hover:shadow-md"
                         }
                    bg-white cursor-pointer`}
               >
                    <div className="flex justify-between items-start">
                         <div
                              className={`p-3 rounded-xl ${isSavings
                                   ? "bg-blue-50 text-blue-600"
                                   : "bg-purple-50 text-purple-600"
                                   }`}
                         >
                              <Icon size={25} />
                         </div>

                         <span className="text-xs font-semibold text-green-600 bg-green-50 px-3 py-1 rounded-full">
                              {account.status || "Active"}
                         </span>
                    </div>

                    <h2 className="text-lg font-semibold text-gray-800 mt-4">
                         {isSavings
                              ? "Savings Account"
                              : "Current Account"}
                    </h2>

                    {balanceLoading[account._id] ? (
                         <p className="text-sm text-gray-400 mt-3">
                              Loading balance...
                         </p>
                    ) : (
                         <p className="text-2xl font-bold text-gray-900 mt-2">
                              {accountBalances[account._id] !== undefined
                                   ? formatCurrency(
                                        accountBalances[account._id],
                                        account.currency || "INR"
                                   )
                                   : "Balance unavailable"}
                         </p>
                    )}

                    <div className="flex items-center justify-between mt-3">
                         <p className="text-sm text-gray-500">
                              {maskAccountNumber(account.accountNumber)}
                         </p>

                         <ArrowUpRight
                              size={19}
                              className="text-blue-600"
                         />
                    </div>
               </button>
          );
     };

     // Information Item Component
     const InfoItem = ({ icon: Icon, label, value }) => (
          <div className="flex items-start gap-3 p-3 sm:p-4 rounded-xl bg-gray-50">
               <div className="p-2 bg-white rounded-lg text-blue-600 shrink-0">
                    <Icon size={19} />
               </div>

               <div className="min-w-0">
                    <p className="text-xs text-gray-500">
                         {label}
                    </p>

                    <p className="text-sm font-semibold text-gray-800 mt-1 break-words">
                         {value || "Not Available"}
                    </p>
               </div>
          </div>
     );

     return (
          <div
               id="AccountsContainer"
               className="flex min-h-screen w-full bg-gray-50"
          >
               {/* Sidebar */}
               <aside
                    id="SideBar"
                    className="hidden lg:block w-1/6 min-w-56 shrink-0 h-screen sticky top-0"
               >
                    <SideBar />
               </aside>

               {/* Main Container */}
               <div className="flex-1 min-w-0 flex flex-col">

                    {/* Navbar */}
                    <header className="h-20 shrink-0 bg-white border-b border-gray-100 shadow-sm flex items-center px-3 sm:px-5">
                         <Navbar />
                    </header>

                    {/* Main Content */}
                    <main
                         id="MainContent"
                         className="flex-1 min-w-0 flex flex-col gap-5 p-4 sm:p-5 lg:p-6"
                    >

                         {/* Heading and Actions */}
                         <section className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                              <div>
                                   <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
                                        My Accounts
                                   </h1>

                                   <p className="text-sm text-gray-500 mt-1">
                                        Manage and monitor your banking accounts.
                                   </p>
                              </div>

                              <div className="flex items-center gap-2">

                                   {/* Create Account Button */}
                                   <button
                                        type="button"
                                        onClick={() => navigate("/create-account")}
                                        disabled={accounts.length === 2}
                                        className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors shadow-sm ${accounts.length === 2
                                             ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                                             : "bg-blue-600 text-white hover:bg-blue-700"
                                             }`}
                                   >
                                        <Plus size={17} />
                                        Create Account
                                   </button>

                                   {/* Refresh Button */}
                                   <button
                                        type="button"
                                        onClick={handleUserAccounts}
                                        disabled={loading}
                                        className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-gray-200 bg-white text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-60"
                                   >
                                        <RefreshCw
                                             size={16}
                                             className={
                                                  loading ? "animate-spin" : ""
                                             }
                                        />

                                        <span className="hidden sm:inline">
                                             Refresh
                                        </span>
                                   </button>
                              </div>
                         </section>

                         {/* Loading */}
                         {loading ? (
                              <div className="bg-white rounded-2xl p-10 text-center text-gray-500">
                                   Loading your accounts...
                              </div>
                         ) : error ? (
                              <div className="bg-red-50 border border-red-100 rounded-xl p-5 text-red-600">
                                   {error}

                                   <button
                                        onClick={handleUserAccounts}
                                        className="ml-3 underline font-semibold"
                                   >
                                        Retry
                                   </button>
                              </div>
                         ) : accounts.length === 0 ? (
                              <div className="bg-white rounded-2xl border border-gray-100 p-8 text-center">
                                   <Wallet
                                        size={35}
                                        className="mx-auto text-gray-400"
                                   />

                                   <h2 className="text-lg font-semibold text-gray-800 mt-3">
                                        No Accounts Found
                                   </h2>

                                   <p className="text-sm text-gray-500 mt-1">
                                        Create your first bank account to get started.
                                   </p>

                                   <button
                                        type="button"
                                        onClick={() => navigate("/createAccount")}
                                        className="inline-flex items-center gap-2 mt-5 px-5 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700"
                                   >
                                        <Plus size={17} />
                                        Create Your First Account
                                   </button>
                              </div>
                         ) : (
                              <>
                                   {/* Account Cards */}
                                   <section
                                        id="accountsTypeContainer"
                                        className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-6"
                                   >
                                        {/* Show Savings Account only if it exists */}
                                        {savingsAccount && (
                                             <AccountCard
                                                  account={savingsAccount}
                                                  type="savings"
                                             />
                                        )}

                                        {/* Show Current Account only if it exists */}
                                        {currentAccount && (
                                             <AccountCard
                                                  account={currentAccount}
                                                  type="current"
                                             />
                                        )}
                                   </section>

                                   {/* Account Information */}
                                   <section
                                        id="accountInformation"
                                        className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
                                   >
                                        <div className="px-4 sm:px-6 py-4 border-b border-gray-100 flex flex-wrap justify-between items-center gap-3">
                                             <div>
                                                  <h2 className="text-lg font-bold text-gray-800">
                                                       Account Information
                                                  </h2>

                                                  <p className="text-xs text-gray-500 mt-1">
                                                       Detailed information about your selected account.
                                                  </p>
                                             </div>

                                             {/* Account Selector */}
                                             <select
                                                  value={selectedAccountId || ""}
                                                  onChange={(e) =>
                                                       setSelectedAccountId(e.target.value)
                                                  }
                                                  className="border border-gray-200 rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-500 bg-white"
                                             >
                                                  {accounts.map((account) => (
                                                       <option
                                                            key={account._id}
                                                            value={account._id}
                                                       >
                                                            {account.accountType} Account
                                                       </option>
                                                  ))}
                                             </select>
                                        </div>

                                        <div className="p-4 sm:p-6">
                                             {selectedAccount && (
                                                  <>
                                                       {/* Selected Account Header */}
                                                       <div className="flex flex-wrap justify-between items-center gap-3 mb-5">
                                                            <div>
                                                                 <p className="text-xs text-gray-500">
                                                                      Selected Account
                                                                 </p>

                                                                 <h3 className="text-xl font-bold text-gray-800 mt-1">
                                                                      {selectedAccount.accountType} Account
                                                                 </h3>
                                                            </div>

                                                            <span className="flex items-center gap-1 text-sm font-medium text-green-600 bg-green-50 px-3 py-2 rounded-lg">
                                                                 <BadgeCheck size={17} />
                                                                 {selectedAccount.status || "Active"}
                                                            </span>
                                                       </div>

                                                       {/* Information Grid */}
                                                       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                                            <InfoItem
                                                                 icon={UserRound}
                                                                 label="Account Holder"
                                                                 value={selectedAccount.accountHolder}
                                                            />

                                                            <InfoItem
                                                                 icon={Hash}
                                                                 label="Account Number"
                                                                 value={maskAccountNumber(
                                                                      selectedAccount.accountNumber
                                                                 )}
                                                            />

                                                            <InfoItem
                                                                 icon={CreditCard}
                                                                 label="Account Type"
                                                                 value={selectedAccount.accountType}
                                                            />

                                                            <InfoItem
                                                                 icon={Wallet}
                                                                 label="Available Balance"
                                                                 value={
                                                                      balanceLoading[selectedAccount._id]
                                                                           ? "Loading balance..."
                                                                           : accountBalances[selectedAccount._id] !== undefined
                                                                                ? formatCurrency(
                                                                                     accountBalances[selectedAccount._id],
                                                                                     selectedAccount.currency || "INR"
                                                                                )
                                                                                : "Balance unavailable"
                                                                 }
                                                            />

                                                            <InfoItem
                                                                 icon={CalendarDays}
                                                                 label="Account Created"
                                                                 value={
                                                                      selectedAccount.createdAt
                                                                           ? new Date(
                                                                                selectedAccount.createdAt
                                                                           ).toLocaleDateString("en-IN")
                                                                           : "Not Available"
                                                                 }
                                                            />

                                                            <InfoItem
                                                                 icon={BadgeCheck}
                                                                 label="Account Status"
                                                                 value={selectedAccount.status}
                                                            />
                                                       </div>
                                                  </>
                                             )}
                                        </div>
                                   </section>

                                   {/* Recent Transactions */}
                                   <section
                                        id="recentTransactions"
                                        className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
                                   >
                                        <div className="px-4 sm:px-6 py-4 border-b border-gray-100 flex justify-between items-center gap-2">
                                             <div>
                                                  <h2 className="text-lg font-bold text-gray-800">
                                                       Recent Transactions
                                                  </h2>

                                                  <p className="text-xs text-gray-500 mt-1">
                                                       {selectedAccount?.accountType} Account
                                                  </p>
                                             </div>

                                             <button
                                                  type="button"
                                                  onClick={() => navigate("/transactions")}
                                                  className="text-sm text-blue-600 font-semibold hover:underline flex items-center gap-1"
                                             >
                                                  View All
                                                  <ArrowRight size={15} />
                                             </button>
                                        </div>

                                        <div className="p-4 sm:p-6">

                                             {transactionsLoading ? (
                                                  <div className="text-center py-8 text-gray-500">
                                                       Loading transactions...
                                                  </div>
                                             ) : transactionsError ? (
                                                  <div className="text-center py-8 text-red-500">
                                                       {transactionsError}
                                                  </div>
                                             ) : filteredTransactions.length > 0 ? (
                                                  <div className="space-y-3">
                                                       {filteredTransactions.map((transaction) => {
                                                            const transactionType =
                                                                 transaction.type?.toUpperCase() ||
                                                                 transaction.transactionType?.toUpperCase();

                                                            const isCredit =
                                                                 transactionType === "CREDIT";

                                                            return (
                                                                 <div
                                                                      key={transaction._id}
                                                                      className="flex items-center justify-between gap-3 border-b border-gray-100 pb-3 last:border-0"
                                                                 >
                                                                      <div className="flex items-center gap-3 min-w-0">
                                                                           <div
                                                                                className={`p-3 rounded-full shrink-0 ${isCredit
                                                                                     ? "bg-green-50 text-green-600"
                                                                                     : "bg-red-50 text-red-600"
                                                                                     }`}
                                                                           >
                                                                                {isCredit ? (
                                                                                     <ArrowDownLeft size={20} />
                                                                                ) : (
                                                                                     <ArrowUpRight size={20} />
                                                                                )}
                                                                           </div>

                                                                           <div className="min-w-0">
                                                                                <p className="font-semibold text-sm text-gray-800 truncate">
                                                                                     {transaction.description ||
                                                                                          transaction.title ||
                                                                                          transaction.type ||
                                                                                          "Transaction"}
                                                                                </p>

                                                                                <p className="text-xs text-gray-500 mt-1">
                                                                                     {transaction.createdAt
                                                                                          ? new Date(
                                                                                               transaction.createdAt
                                                                                          ).toLocaleDateString("en-IN")
                                                                                          : "Date unavailable"}
                                                                                </p>
                                                                           </div>
                                                                      </div>

                                                                      <p
                                                                           className={`font-bold text-sm whitespace-nowrap ${isCredit
                                                                                ? "text-green-600"
                                                                                : "text-red-600"
                                                                                }`}
                                                                      >
                                                                           {isCredit ? "+" : "-"}

                                                                           {formatCurrency(
                                                                                transaction.amount,
                                                                                selectedAccount.currency || "INR"
                                                                           )}
                                                                      </p>
                                                                 </div>
                                                            );
                                                       })}
                                                  </div>
                                             ) : (
                                                  <div className="text-center py-8">
                                                       <Clock
                                                            size={32}
                                                            className="mx-auto text-gray-300"
                                                       />

                                                       <p className="text-gray-700 font-medium mt-3">
                                                            No Recent Transactions
                                                       </p>

                                                       <p className="text-sm text-gray-400 mt-1">
                                                            Transactions for this account will appear here.
                                                       </p>
                                                  </div>
                                             )}
                                        </div>
                                   </section>
                              </>
                         )}
                    </main>
               </div>
          </div>
     );
};

export default AccountsLayout;