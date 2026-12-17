
import React, { useEffect, useRef, useState } from "react";
import SideBar from "../SideBar/SideBar";
import RecentTransaction from "./RecentTransaction";
import AxioxInstance from "../../api/AxioxInstance";
import PaymentSuccess from "./PaymentSuccess";

// Transfer Options
const transferOptions = [
     { id: "account", label: "To Account", icon: "ri-bank-line" },
     { id: "upi", label: "To UPI", icon: "ri-smartphone-line" },
     { id: "beneficiary", label: "To Beneficiary", icon: "ri-user-received-line" },
];

// Reusable Input Field
const InputField = ({
     label,
     placeholder,
     type = "text",
     icon,
     required = true,
     inputMode,
     value,
     onChange,
     min,
     step,
     disabled = false,
}) => (
     <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-gray-700">
               {label} {required && <span className="text-red-500">*</span>}
          </label>

          <div className="relative flex items-center">
               {icon && (
                    <i className={`${icon} absolute left-3 text-gray-400 text-lg`}></i>
               )}

               <input
                    type={type}
                    inputMode={inputMode}
                    placeholder={placeholder}
                    required={required}
                    value={value}
                    onChange={onChange}
                    min={min}
                    step={step}
                    disabled={disabled}
                    className={`w-full border border-gray-200 rounded-xl py-3 pr-4
                    ${icon ? "pl-10" : "pl-4"}
                    text-sm text-gray-700 outline-none bg-white
                    placeholder:text-gray-400
                    focus:border-blue-500 focus:ring-2 focus:ring-blue-100
                    disabled:bg-gray-100 disabled:cursor-not-allowed
                    transition-all`}
               />
          </div>
     </div>
);

// Main Component
const FundTransferLayout = () => {
     const [activeTab, setActiveTab] = useState("account");

     // Accounts
     const [accounts, setAccounts] = useState([]);
     const [selectedAccount, setSelectedAccount] = useState("");
     const [accountsLoading, setAccountsLoading] = useState(true);
     const [accountsError, setAccountsError] = useState("");

     // Receiver
     const [receiverAccountNumber, setReceiverAccountNumber] = useState("");
     const [verifiedReceiver, setVerifiedReceiver] = useState(null);
     const [verifyLoading, setVerifyLoading] = useState(false);
     const [verifyError, setVerifyError] = useState("");

     // Payment details
     const [amount, setAmount] = useState("");
     const [remarks, setRemarks] = useState("");

     // Transaction
     const [transferLoading, setTransferLoading] = useState(false);
     const [transferError, setTransferError] = useState("");
     const [successTransaction, setSuccessTransaction] = useState(null);

     // Keep same key if a request needs to be retried.
     const idempotencyKeyRef = useRef("");

     // Refresh recent transactions after successful transfer.
     const [recentRefreshKey, setRecentRefreshKey] = useState(0);

     // --------------------------------------------------
     // FETCH USER ACCOUNTS
     // --------------------------------------------------

     useEffect(() => {
          const fetchAccounts = async () => {
               try {
                    setAccountsLoading(true);
                    setAccountsError("");

                    const response = await AxioxInstance.get(
                         "/accounts/getUserAccounts"
                    );
                    console.log("Response : ", response.data[0].accountNumber);

                    const userAccounts = Array.isArray(response.data)
                         ? response.data
                         : response.data?.accounts || response.data?.data?.accounts || [];

                    console.log("User Accounts:", userAccounts);

                    setAccounts(userAccounts);

                    const activeAccounts = userAccounts.filter(
                         (account) => account.status === "ACTIVE"
                    );

                    if (activeAccounts.length > 0) {
                         setSelectedAccount(activeAccounts[0]._id);
                    } else {
                         setAccountsError("No active bank account found.");
                    }
               } catch (error) {
                    console.error("Fetch Accounts Error:", error);

                    setAccountsError(
                         error.response?.data?.message ||
                         "Unable to fetch your accounts."
                    );
               } finally {
                    setAccountsLoading(false);
               }
          };

          fetchAccounts();
     }, []);

     // --------------------------------------------------
     // SELECTED ACCOUNT
     // --------------------------------------------------

     const selectedAccountDetails = accounts.find(
          (account) => account._id === selectedAccount
     );

     const handleAccountChange = (e) => {
          setSelectedAccount(e.target.value);

          // Receiver verification is reset when sender changes.
          setVerifiedReceiver(null);
          setVerifyError("");
          setTransferError("");
          setSuccessTransaction(null);
          idempotencyKeyRef.current = "";
     };

     // --------------------------------------------------
     // VERIFY RECEIVER ACCOUNT
     // --------------------------------------------------

     const handleVerifyAccount = async () => {
          if (!receiverAccountNumber.trim()) {
               setVerifyError("Please enter receiver account number.");
               return;
          }

          try {
               setVerifyLoading(true);
               setVerifyError("");
               setTransferError("");
               setVerifiedReceiver(null);
               setSuccessTransaction(null);

               const response = await AxioxInstance.post(
                    "/accounts/verifyReceiverAccount",
                    {
                         accountNumber: receiverAccountNumber.trim(),
                    }
               );

               const receiver = response.data?.receiver;

               if (!receiver?.accountId) {
                    setVerifyError("Unable to verify receiver account.");
                    return;
               }

               // Prevent sending to the selected sender account.
               if (receiver.accountId === selectedAccount) {
                    setVerifyError("You cannot transfer money to your own account.");
                    return;
               }

               setVerifiedReceiver(receiver);
          } catch (error) {
               console.error("Verify Receiver Error:", error);

               setVerifyError(
                    error.response?.data?.message ||
                    "Receiver verification failed."
               );
          } finally {
               setVerifyLoading(false);
          }
     };

     // --------------------------------------------------
     // RECEIVER INPUT CHANGE
     // --------------------------------------------------

     const handleReceiverChange = (e) => {
          setReceiverAccountNumber(e.target.value);

          // Any change invalidates previous verification.
          setVerifiedReceiver(null);
          setVerifyError("");
          setTransferError("");
          setSuccessTransaction(null);

          // A changed request must get a new idempotency key.
          idempotencyKeyRef.current = "";
     };

     // --------------------------------------------------
     // CREATE TRANSACTION
     // --------------------------------------------------

     const handleTransfer = async (e) => {
          e.preventDefault();

          setTransferError("");
          setSuccessTransaction(null);

          if (!selectedAccount) {
               setTransferError("Please select your sender account.");
               return;
          }

          if (!verifiedReceiver) {
               setTransferError("Please verify receiver account first.");
               return;
          }

          if (verifiedReceiver.accountId === selectedAccount) {
               setTransferError("You cannot transfer money to your own account.");
               return;
          }

          const transferAmount = Number(amount);

          if (
               amount.trim() === "" ||
               !Number.isFinite(transferAmount) ||
               transferAmount <= 0
          ) {
               setTransferError("Please enter a valid amount greater than zero.");
               return;
          }

          if (
               Math.round(transferAmount * 100) !== transferAmount * 100
          ) {
               setTransferError("Amount can have maximum 2 decimal places.");
               return;
          }

          try {
               setTransferLoading(true);

               // Generate a key once and reuse it for retries.
               if (!idempotencyKeyRef.current) {
                    idempotencyKeyRef.current = crypto.randomUUID();
               }

               const response = await AxioxInstance.post("/transactions", {
                    senderAccount: selectedAccount,
                    receiverAccount: verifiedReceiver.accountId,
                    amount: transferAmount,
                    idempotencyKey: idempotencyKeyRef.current,
               });

               setSuccessTransaction(response.data?.transaction || response.data);

               // Reset form after successful transaction.
               setAmount("");
               setRemarks("");
               setReceiverAccountNumber("");
               setVerifiedReceiver(null);

               // A new transaction requires a new key.
               idempotencyKeyRef.current = "";

               // Refresh Recent Transactions.
               setRecentRefreshKey((previous) => previous + 1);

          } catch (error) {
               console.error("Transfer Error:", error);

               setTransferError(
                    error.response?.data?.message ||
                    "Transaction failed. Please try again."
               );
          } finally {
               setTransferLoading(false);
          }
     };

     // --------------------------------------------------
     // FORMAT ACCOUNT NUMBER
     // --------------------------------------------------

     const maskAccountNumber = (accountNumber = "") => {
          const value = String(accountNumber);

          if (value.length <= 4) return value;

          return `**** **** ${value.slice(-4)}`;
     };

     // --------------------------------------------------
     // RENDER
     // --------------------------------------------------

     return (
          <div
               id="FundTransferContainer"
               className="flex min-h-screen w-full bg-gray-50"
          >
               {/* Sidebar */}
               <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
                    <SideBar />
               </aside>

               {/* Main Content */}
               <div className="flex-1 min-w-0 flex flex-col">
                    <main className="flex-1 min-w-0 p-3 sm:p-5 lg:p-6">

                         {/* Page Heading */}
                         <div className="mb-5">
                              <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
                                   Transfer Money
                              </h1>

                              <p className="text-sm text-gray-500 mt-1">
                                   Send money securely and conveniently.
                              </p>
                         </div>

                         {/* Transfer Container */}
                         <div
                              id="transferMoneyContainer"
                              className="grid grid-cols-1 xl:grid-cols-5 gap-5 items-start"
                         >

                              {/* Left Section */}
                              <section
                                   id="transferMoneyLeft"
                                   className="xl:col-span-3 min-w-0 bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"
                              >

                                   {/* Transfer Tabs */}
                                   <div className="grid grid-cols-3 border-b border-gray-100 p-2 sm:p-3 gap-2">
                                        {transferOptions.map((option) => {
                                             const isActive = activeTab === option.id;
                                             const isAvailable = option.id === "account";

                                             return (
                                                  <button
                                                       key={option.id}
                                                       type="button"
                                                       disabled={!isAvailable}
                                                       onClick={() => {
                                                            if (isAvailable) {
                                                                 setActiveTab(option.id);
                                                            }
                                                       }}
                                                       className={`
                                                flex flex-col sm:flex-row items-center justify-center
                                                gap-1.5 sm:gap-2 px-2 py-3 rounded-xl
                                                text-xs sm:text-sm font-semibold transition-all
                                                ${isActive
                                                                 ? "bg-blue-600 text-white shadow-md"
                                                                 : isAvailable
                                                                      ? "bg-gray-50 text-gray-500 hover:bg-blue-50 hover:text-blue-600"
                                                                      : "bg-gray-50 text-gray-300 cursor-not-allowed"
                                                            }
                                            `}
                                                  >
                                                       <i className={`${option.icon} text-lg sm:text-xl`}></i>
                                                       <span>{option.label}</span>
                                                  </button>
                                             );
                                        })}
                                   </div>

                                   {/* Form Section */}
                                   <div className="p-4 sm:p-6 lg:p-7">

                                        <div className="mb-6">
                                             <h2 className="text-lg font-bold text-gray-800">
                                                  To Account
                                             </h2>

                                             <p className="text-sm text-gray-400 mt-1">
                                                  Enter receiver account details to transfer money.
                                             </p>
                                        </div>

                                        <form
                                             onSubmit={handleTransfer}
                                             className="flex flex-col gap-5"
                                        >

                                             {/* Sender Account */}
                                             <div className="flex flex-col gap-2">
                                                  <label className="text-sm font-semibold text-gray-700">
                                                       From Account
                                                       <span className="text-red-500"> *</span>
                                                  </label>

                                                  <div className="relative">
                                                       <i className="ri-bank-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg"></i>

                                                       <select
                                                            required
                                                            value={selectedAccount}
                                                            onChange={handleAccountChange}
                                                            disabled={accountsLoading || accounts.length === 0}
                                                            className="w-full appearance-none border border-gray-200 rounded-xl
                                                    py-3 pl-10 pr-10 text-sm text-gray-700 bg-white outline-none
                                                    focus:border-blue-500 focus:ring-2 focus:ring-blue-100
                                                    disabled:bg-gray-100"
                                                       >
                                                            <option value="" disabled>
                                                                 Select your account
                                                            </option>

                                                            {accounts
                                                                 .filter((account) => account.status === "ACTIVE")
                                                                 .map((account) => (
                                                                      <option
                                                                           key={account._id}
                                                                           value={account._id}
                                                                      >
                                                                           {account.accountType} Account -{" "}
                                                                           {maskAccountNumber(account.accountNumber)}
                                                                      </option>
                                                                 ))}
                                                       </select>

                                                       <i className="ri-arrow-down-s-line absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"></i>
                                                  </div>

                                                  {accountsLoading && (
                                                       <p className="text-xs text-gray-400">
                                                            Loading your accounts...
                                                       </p>
                                                  )}

                                                  {accountsError && (
                                                       <p className="text-xs text-red-500">
                                                            {accountsError}
                                                       </p>
                                                  )}
                                             </div>

                                             {/* Receiver Account */}
                                             <div className="flex flex-col gap-2">
                                                  <label className="text-sm font-semibold text-gray-700">
                                                       To Account Number
                                                       <span className="text-red-500"> *</span>
                                                  </label>

                                                  <div className="flex flex-col sm:flex-row gap-2">
                                                       <div className="relative flex-1">
                                                            <i className="ri-bank-card-line absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-lg"></i>

                                                            <input
                                                                 type="text"
                                                                 inputMode="numeric"
                                                                 placeholder="Enter receiver account number"
                                                                 value={receiverAccountNumber}
                                                                 onChange={handleReceiverChange}
                                                                 className="w-full border border-gray-200 rounded-xl
                                                        py-3 pl-10 pr-4 text-sm text-gray-700 outline-none
                                                        bg-white placeholder:text-gray-400
                                                        focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                                            />
                                                       </div>

                                                       <button
                                                            type="button"
                                                            onClick={handleVerifyAccount}
                                                            disabled={
                                                                 verifyLoading ||
                                                                 !receiverAccountNumber.trim() ||
                                                                 !selectedAccount
                                                            }
                                                            className="px-5 py-3 rounded-xl bg-blue-50 text-blue-600
                                                    hover:bg-blue-100 font-semibold text-sm
                                                    disabled:opacity-50 disabled:cursor-not-allowed
                                                    transition-all"
                                                       >
                                                            {verifyLoading ? "Verifying..." : "Verify"}
                                                       </button>
                                                  </div>

                                                  {verifyError && (
                                                       <p className="text-xs text-red-500">
                                                            {verifyError}
                                                       </p>
                                                  )}

                                                  {/* Verified Receiver Details */}
                                                  {verifiedReceiver && (
                                                       <div className="flex items-center gap-3 p-3 rounded-xl
                                                border border-green-200 bg-green-50">

                                                            <div className="w-10 h-10 rounded-full bg-green-100
                                                    flex items-center justify-center">
                                                                 <i className="ri-user-line text-green-600 text-xl"></i>
                                                            </div>

                                                            <div className="flex-1 min-w-0">
                                                                 <p className="text-sm font-semibold text-gray-800">
                                                                      {verifiedReceiver.accountHolder}
                                                                 </p>

                                                                 <p className="text-xs text-gray-500">
                                                                      {verifiedReceiver.accountNumber}
                                                                 </p>
                                                            </div>

                                                            <div className="flex items-center gap-1 text-green-600 text-xs font-semibold">
                                                                 <i className="ri-checkbox-circle-fill"></i>
                                                                 Verified
                                                            </div>
                                                       </div>
                                                  )}
                                             </div>

                                             {/* Amount */}
                                             <InputField
                                                  label="Amount"
                                                  placeholder="Enter amount"
                                                  type="number"
                                                  icon="ri-money-rupee-circle-line"
                                                  inputMode="decimal"
                                                  value={amount}
                                                  onChange={(e) => {
                                                       setAmount(e.target.value);
                                                       setTransferError("");
                                                       setSuccessTransaction(null);
                                                  }}
                                                  min="0.01"
                                                  step="0.01"
                                             />

                                             {/* Remarks */}
                                             <InputField
                                                  label="Remarks (Optional)"
                                                  placeholder="e.g. Rent, Bill, Shopping..."
                                                  required={false}
                                                  icon="ri-sticky-note-line"
                                                  value={remarks}
                                                  onChange={(e) => setRemarks(e.target.value)}
                                             />

                                             {/* Error Message */}
                                             {transferError && (
                                                  <div className="flex items-start gap-2 p-3 rounded-xl
                                            bg-red-50 border border-red-200 text-red-600">
                                                       <i className="ri-error-warning-line text-lg"></i>
                                                       <p className="text-sm">{transferError}</p>
                                                  </div>
                                             )}

                                             {/* Success Message */}
                                             {successTransaction && (
                                                  <PaymentSuccess
                                                       transaction={successTransaction}
                                                       onDone={() => setSuccessTransaction(null)}
                                                  />
                                             )}

                                             {/* Continue Button */}
                                             <button
                                                  type="submit"
                                                  disabled={
                                                       transferLoading ||
                                                       accountsLoading ||
                                                       accounts.length === 0
                                                  }
                                                  className="w-full flex items-center justify-center gap-2
                                            bg-blue-600 hover:bg-blue-700 active:scale-[0.99]
                                            text-white font-semibold py-3 rounded-xl
                                            transition-all shadow-sm
                                            disabled:opacity-60 disabled:cursor-not-allowed"
                                             >
                                                  {transferLoading ? (
                                                       <>
                                                            <i className="ri-loader-4-line animate-spin text-lg"></i>
                                                            Processing...
                                                       </>
                                                  ) : (
                                                       <>
                                                            Continue
                                                            <i className="ri-arrow-right-line text-lg"></i>
                                                       </>
                                                  )}
                                             </button>

                                             <div className="flex items-center justify-center gap-2 text-xs text-gray-400">
                                                  <i className="ri-shield-check-line text-green-500 text-base"></i>
                                                  Secure and encrypted transaction
                                             </div>
                                        </form>
                                   </div>
                              </section>

                              {/* Right Section - Recent Transactions */}
                              <aside
                                   id="transferMoneyRight"
                                   className="xl:col-span-2 min-w-0 bg-white border border-gray-100 rounded-2xl shadow-sm overflow-hidden"
                              >
                                   <RecentTransaction key={recentRefreshKey} selectedAccount={selectedAccount} />
                              </aside>

                         </div>
                    </main>
               </div>
          </div>
     );
};

export default FundTransferLayout;
