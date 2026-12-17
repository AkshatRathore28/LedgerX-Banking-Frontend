
import { useState } from "react";
import { AlertCircle, CheckCircle2 } from "lucide-react";

import AdminSidebar from "../SideBar/AdminSideBar";
import AdminNavbar from "../Nav Bar/AdminNavBar";

import {
     getCustomerAccounts,
     createCashDepositTransaction,
} from "../../../api/adminAccountsApi";

import CashDepositHeader from "./CashDepositHeader";
import AccountSearch from "./AccountSearch";
import CustomerAccountDetails from "./CustomerAccountDetails";
import DepositForm from "./DepositForm";
import DepositConfirmation from "./DepositConfirmation";

function getErrorMessage(error) {
     return (
          error?.response?.data?.message ||
          error?.message ||
          "Something went wrong. Please try again."
     );
}

function CashDepositPage() {
     const [accountNumber, setAccountNumber] = useState("");
     const [account, setAccount] = useState(null);

     const [amount, setAmount] = useState("");
     const [description, setDescription] = useState("");

     const [searchLoading, setSearchLoading] = useState(false);
     const [depositLoading, setDepositLoading] = useState(false);

     const [error, setError] = useState("");
     const [success, setSuccess] = useState("");

     const [completedTransaction, setCompletedTransaction] =
          useState(null);

     const [idempotencyKey, setIdempotencyKey] = useState(
          () => crypto.randomUUID()
     );

     // -------------------- Search Account --------------------

     const handleSearchAccount = async () => {
          if (accountNumber.length !== 12) {
               setError("Please enter a valid 12-digit account number.");
               return;
          }

          try {
               setSearchLoading(true);
               setError("");
               setSuccess("");
               setAccount(null);
               setCompletedTransaction(null);

               setAmount("");
               setDescription("");

               const response = await getCustomerAccounts({
                    search: accountNumber,
                    page: 1,
                    limit: 10,
               });

               const accounts = response?.accounts || [];

               const matchedAccount = accounts.find(
                    (item) =>
                         String(item.accountNumber || item.accountNo) ===
                         accountNumber
               );

               if (!matchedAccount) {
                    setError("No account found with this account number.");
                    return;
               }

               setAccount(matchedAccount);
          } catch (error) {
               setError(getErrorMessage(error));
          } finally {
               setSearchLoading(false);
          }
     };

     // -------------------- Cash Deposit --------------------

     const handleDeposit = async () => {
          if (!account) return;

          if (account.status !== "ACTIVE") {
               setError("Cash deposit is allowed only for ACTIVE accounts.");
               return;
          }

          const depositAmount = Number(amount);

          if (
               !Number.isFinite(depositAmount) ||
               depositAmount <= 0 ||
               !/^\d+(\.\d{1,2})?$/.test(amount)
          ) {
               setError("Please enter a valid deposit amount.");
               return;
          }

          const confirmed = window.confirm(
               `Confirm cash deposit of ₹${depositAmount.toLocaleString("en-IN")} into account ${account.accountNumber}?`
          );

          if (!confirmed) return;

          try {
               setDepositLoading(true);
               setError("");
               setSuccess("");

               const response = await createCashDepositTransaction({
                    receiverAccount: String(
                         account.accountNumber || account.accountNo
                    ),
                    amount: depositAmount,
                    idempotencyKey,
                    description: description.trim(),
               });

               setCompletedTransaction({
                    ...response?.transaction,
                    amount:
                         response?.transaction?.amount ?? depositAmount,
                    currency: account.currency || "INR",
               });

               setSuccess(
                    response?.message || "Cash deposited successfully."
               );
          } catch (error) {
               setError(getErrorMessage(error));
          } finally {
               setDepositLoading(false);
          }
     };

     // -------------------- New Deposit --------------------

     const handleNewDeposit = () => {
          setAccount(null);
          setAccountNumber("");
          setAmount("");
          setDescription("");
          setError("");
          setSuccess("");
          setCompletedTransaction(null);
          setIdempotencyKey(crypto.randomUUID());
     };

     // -------------------- Render --------------------

     return (
          <div className="min-h-screen w-full bg-[#f4f7fc]">
               <AdminSidebar />

               <div className="flex min-h-screen min-w-0 flex-col lg:ml-[270px] lg:w-[calc(100%-270px)]">
                    <AdminNavbar />

                    <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
                         <CashDepositHeader />

                         {/* Error Message */}
                         {error && (
                              <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-600">
                                   <AlertCircle
                                        size={19}
                                        className="mt-0.5 shrink-0"
                                   />
                                   <p>{error}</p>
                              </div>
                         )}

                         {/* Success Message */}
                         {success && !completedTransaction && (
                              <div className="mb-5 flex items-center gap-3 rounded-xl border border-green-100 bg-green-50 p-4 text-sm text-green-700">
                                   <CheckCircle2 size={19} />
                                   {success}
                              </div>
                         )}

                         <div className="space-y-6">
                              {!completedTransaction ? (
                                   <>
                                        <AccountSearch
                                             accountNumber={accountNumber}
                                             setAccountNumber={setAccountNumber}
                                             onSearch={handleSearchAccount}
                                             loading={searchLoading}
                                        />

                                        {account && (
                                             <>
                                                  <CustomerAccountDetails
                                                       account={account}
                                                  />

                                                  <DepositForm
                                                       account={account}
                                                       amount={amount}
                                                       setAmount={setAmount}
                                                       description={description}
                                                       setDescription={setDescription}
                                                       onSubmit={handleDeposit}
                                                       loading={depositLoading}
                                                  />
                                             </>
                                        )}
                                   </>
                              ) : (
                                   <DepositConfirmation
                                        transaction={completedTransaction}
                                        onNewDeposit={handleNewDeposit}
                                   />
                              )}
                         </div>
                    </main>
               </div>
          </div>
     );
}

export default CashDepositPage;
