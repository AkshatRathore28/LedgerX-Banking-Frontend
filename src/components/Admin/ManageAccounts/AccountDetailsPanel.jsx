
import { useRef, useState } from "react";

import {
     X,
     UserRound,
     CreditCard,
     CalendarDays,
     Building2,
     Hash,
     Mail,
     Phone,
     Wallet,
     RefreshCw,
     Eye,
     ArrowRightLeft,
     FileText,
     Snowflake,
     MoreHorizontal,
     Landmark,
     Banknote
} from "lucide-react";

import AccountStatusBadge from "./AccountStatusBadge";
import AccountActions from "./AccountActions";
import AccountTransactions from "./AccountTransactions";
import CashDepositModal from "./CashDepositModal";

const formatCurrency = (amount) => {
     return new Intl.NumberFormat("en-IN", {
          style: "currency",
          currency: "INR",
          maximumFractionDigits: 2,
     }).format(Number(amount || 0));
};

const formatDate = (date) => {
     if (!date) return "—";

     const parsed = new Date(date);

     if (Number.isNaN(parsed.getTime())) return "—";

     return parsed.toLocaleDateString("en-IN", {
          day: "2-digit",
          month: "long",
          year: "numeric",
     });
};

function DetailItem({ icon: Icon, label, value }) {
     return (
          <div className="flex items-start gap-3">
               <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                    <Icon size={17} />
               </div>

               <div className="min-w-0">
                    <p className="text-xs font-medium text-gray-500">
                         {label}
                    </p>

                    <p className="mt-1 break-words text-sm font-semibold text-gray-800">
                         {value || "—"}
                    </p>
               </div>
          </div>
     );
}

function SectionHeading({ icon: Icon, children }) {
     return (
          <div className="mb-5 flex items-center gap-3">
               <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                    <Icon size={19} />
               </div>

               <h3 className="font-bold text-gray-800">
                    {children}
               </h3>
          </div>
     );
}

function AccountDetailsPanel({
     account,
     loading = false,
     onClose,
     onAction,
     onDepositCash,

     transactions = [],
     transactionsLoading = false,
     transactionPagination = {},
     transactionPage = 1,
     transactionType = "ALL",
     onTransactionTypeChange,
     onTransactionPageChange,
     onRefreshTransactions,
}) {
     const [showDepositModal, setShowDepositModal] = useState(false);
     const transactionsRef = useRef(null);

     if (!account && !loading) return null;

     const user = account?.user || {};

     const accountNumber =
          account?.accountNumber || account?.accountNo || "—";

     const balance =
          account?.balance ?? account?.currentBalance ?? 0;

     const accountHolder =
          account?.accountHolder ||
          user.fullName ||
          user.name ||
          "Customer";

     const initials = accountHolder
          .split(" ")
          .filter(Boolean)
          .slice(0, 2)
          .map((word) => word[0])
          .join("")
          .toUpperCase();

     const isActive =
          String(account?.status || "").toUpperCase() === "ACTIVE";

     const scrollToTransactions = () => {
          transactionsRef.current?.scrollIntoView({
               behavior: "smooth",
               block: "start",
          });
     };

     return (
          <div className="fixed inset-0 z-50 flex justify-end bg-black/40">

               {/* Background Overlay */}
               <div
                    className="absolute inset-0"
                    onClick={onClose}
               />

               {/* Details Drawer */}
               <div className="relative z-10 flex h-full w-full max-w-4xl flex-col overflow-hidden bg-[#f4f7fc] shadow-2xl">

                    {/* Header */}
                    <div className="flex items-center justify-between border-b border-gray-100 bg-white px-5 py-4 sm:px-7">
                         <div>
                              <h2 className="text-lg font-bold text-gray-800">
                                   Account Details
                              </h2>

                              <p className="mt-1 text-sm text-gray-500">
                                   View account information and manage account activities.
                              </p>
                         </div>

                         <button
                              type="button"
                              onClick={onClose}
                              className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-800"
                         >
                              <X size={21} />
                         </button>
                    </div>

                    {/* Scrollable Content */}
                    <div className="flex-1 space-y-5 overflow-y-auto p-5 sm:p-7">

                         {loading ? (
                              <div className="flex min-h-64 flex-col items-center justify-center gap-3">
                                   <RefreshCw
                                        size={30}
                                        className="animate-spin text-blue-600"
                                   />

                                   <p className="text-sm text-gray-500">
                                        Loading account details...
                                   </p>
                              </div>
                         ) : (
                              <>

                                   {/* Account Overview */}
                                   <div className="overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm">

                                        {/* Customer Hero */}
                                        <div className="flex flex-col gap-4 bg-gradient-to-r from-blue-100 to-blue-50 p-5 sm:flex-row sm:items-center sm:justify-between">

                                             <div className="flex items-center gap-4">
                                                  <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border-4 border-white bg-blue-100 text-xl font-bold text-blue-700 shadow-sm">
                                                       {initials}
                                                  </div>

                                                  <div>
                                                       <h3 className="text-xl font-bold text-gray-900">
                                                            {accountHolder}
                                                       </h3>

                                                       <p className="mt-1 text-sm font-medium text-gray-600">
                                                            {accountNumber}
                                                       </p>
                                                  </div>
                                             </div>

                                             <div className="flex flex-col items-start gap-2 sm:items-end">
                                                  <AccountStatusBadge
                                                       status={account.status}
                                                  />

                                                  <div className="flex items-center gap-2 text-sm font-semibold text-blue-800">
                                                       <Landmark size={17} />
                                                       {account.accountType || "Bank"} Account
                                                  </div>
                                             </div>
                                        </div>

                                        {/* Balance and Buttons */}
                                        <div className="flex flex-col gap-5 border-t border-blue-100 bg-white p-5 lg:flex-row lg:items-center lg:justify-between">

                                             <div>
                                                  <p className="text-sm font-semibold text-gray-600">
                                                       Current Balance
                                                  </p>

                                                  <p className="mt-1 text-3xl font-bold tracking-tight text-gray-900">
                                                       {formatCurrency(balance)}
                                                  </p>

                                                  <p className="mt-1 text-xs font-medium text-gray-500">
                                                       Available Balance
                                                  </p>
                                             </div>

                                             <div className="flex flex-col gap-3 sm:flex-row">

                                                  {account.status === "ACTIVE" && (
                                                       <button
                                                            type="button"
                                                            onClick={() => setShowDepositModal(true)}
                                                            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 sm:w-auto"
                                                       >
                                                            <Banknote size={18} />
                                                            Deposit Cash
                                                       </button>
                                                  )}

                                                  <button
                                                       type="button"
                                                       onClick={scrollToTransactions}
                                                       className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-white border border-blue-200 px-4 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50 sm:w-auto"
                                                  >
                                                       <ArrowRightLeft size={18} />
                                                       View Transactions
                                                  </button>

                                             </div>
                                        </div>
                                   </div>

                                   {/* Customer Information */}
                                   <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

                                        <SectionHeading icon={UserRound}>
                                             Customer Information
                                        </SectionHeading>

                                        <div className="grid gap-5 sm:grid-cols-2">
                                             <DetailItem
                                                  icon={UserRound}
                                                  label="Account Holder"
                                                  value={accountHolder}
                                             />

                                             <DetailItem
                                                  icon={CalendarDays}
                                                  label="Date of Birth"
                                                  value={formatDate(user.dateOfBirth)}
                                             />

                                             <DetailItem
                                                  icon={Phone}
                                                  label="Mobile Number"
                                                  value={user.mobile || account.mobile}
                                             />

                                             <DetailItem
                                                  icon={Mail}
                                                  label="Email Address"
                                                  value={user.email || account.email}
                                             />

                                             <DetailItem
                                                  icon={Building2}
                                                  label="Address"
                                                  value={user.address}
                                             />
                                        </div>
                                   </div>

                                   {/* Account Information */}
                                   <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

                                        <SectionHeading icon={Landmark}>
                                             Account Information
                                        </SectionHeading>

                                        <div className="grid gap-5 sm:grid-cols-2">
                                             <DetailItem
                                                  icon={Hash}
                                                  label="Account Number"
                                                  value={accountNumber}
                                             />

                                             <DetailItem
                                                  icon={Building2}
                                                  label="IFSC Code"
                                                  value={account.ifscCode}
                                             />

                                             <DetailItem
                                                  icon={Wallet}
                                                  label="Account Type"
                                                  value={account.accountType}
                                             />

                                             <DetailItem
                                                  icon={CalendarDays}
                                                  label="Opening Date"
                                                  value={formatDate(
                                                       account.createdAt || account.openingDate
                                                  )}
                                             />

                                             <DetailItem
                                                  icon={CreditCard}
                                                  label="Currency"
                                                  value={account.currency || "INR"}
                                             />

                                             <DetailItem
                                                  icon={Hash}
                                                  label="Account Category"
                                                  value={account.accountCategory}
                                             />
                                        </div>
                                   </div>

                                   {/* Quick Actions */}
                                   <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">

                                        <SectionHeading icon={MoreHorizontal}>
                                             Quick Actions
                                        </SectionHeading>

                                        <AccountActions
                                             account={account}
                                             loadingAction=""
                                             onAction={onAction}
                                        />
                                   </div>

                                   {/* Transaction History */}
                                   <div
                                        ref={transactionsRef}
                                        className="scroll-mt-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm"
                                   >

                                        <div className="mb-5 flex items-center justify-between">
                                             <SectionHeading icon={FileText}>
                                                  Account Transactions
                                             </SectionHeading>

                                             <button
                                                  type="button"
                                                  onClick={onRefreshTransactions}
                                                  disabled={transactionsLoading}
                                                  className="inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-50 disabled:opacity-50"
                                             >
                                                  <RefreshCw
                                                       size={15}
                                                       className={
                                                            transactionsLoading
                                                                 ? "animate-spin"
                                                                 : ""
                                                       }
                                                  />
                                                  Refresh
                                             </button>
                                        </div>

                                        <AccountTransactions
                                             transactions={transactions}
                                             loading={transactionsLoading}
                                             pagination={transactionPagination}
                                             page={transactionPage}
                                             type={transactionType}
                                             onTypeChange={onTransactionTypeChange}
                                             onPageChange={onTransactionPageChange}
                                             onRefresh={onRefreshTransactions}
                                        />
                                   </div>

                              </>
                         )}
                    </div>
               </div>
               {showDepositModal && (
                    <CashDepositModal
                         account={account}
                         onClose={() => setShowDepositModal(false)}
                         onSuccess={async (response) => {
                              setShowDepositModal(false);
                              await onDepositSuccess?.(response);
                         }}
                    />
               )}
          </div>
     );
}

export default AccountDetailsPanel;
