
import { useCallback, useEffect, useState } from "react";

import AdminSidebar from "../SideBar/AdminSideBar";
import AdminNavbar from "../Nav Bar/AdminNavBar";

import {
     getCustomerAccounts,
     getAccountDetails,
     blockAccount,
     unblockAccount,
     restrictAccountDebit,
     unrestrictAccountDebit,
     getAccountTransactions,
} from "../../../api/adminAccountsApi";

import AccountsSummary from "./AccountsSummary";
import AccountsFilters from "./AccountFilters";
import AccountsTable from "./AccountsTable";
import AccountDetailsPanel from "./AccountDetailsPanel";

function getErrorMessage(error) {
     return (
          error?.response?.data?.message ||
          error?.message ||
          "Something went wrong. Please try again."
     );
}

function ManageAccountsPage() {
     // -------------------- Accounts State --------------------

     const [accounts, setAccounts] = useState([]);
     const [pagination, setPagination] = useState({
          total: 0,
          page: 1,
          limit: 10,
          totalPages: 1,
     });

     const [loading, setLoading] = useState(false);
     const [error, setError] = useState("");

     // -------------------- Filters State --------------------

     const [search, setSearch] = useState("");
     const [accountType, setAccountType] = useState("ALL");
     const [status, setStatus] = useState("ALL");
     const [page, setPage] = useState(1);

     // -------------------- Details State --------------------

     const [selectedAccount, setSelectedAccount] = useState(null);
     const [detailsLoading, setDetailsLoading] = useState(false);

     // -------------------- Transaction State --------------------

     const [transactions, setTransactions] = useState([]);
     const [transactionsLoading, setTransactionsLoading] = useState(false);

     const [transactionPagination, setTransactionPagination] = useState({
          total: 0,
          page: 1,
          limit: 10,
          totalPages: 1,
     });

     const [transactionPage, setTransactionPage] = useState(1);
     const [transactionType, setTransactionType] = useState("ALL");

     // -------------------- Action State --------------------

     const [actionLoading, setActionLoading] = useState("");
     const [notice, setNotice] = useState(null);

     // -------------------- Summary State --------------------

     const [summary, setSummary] = useState(null);

     // -------------------- Fetch Customer Accounts --------------------

     const fetchAccounts = useCallback(async () => {
          try {
               setLoading(true);
               setError("");

               const response = await getCustomerAccounts({
                    search: search.trim(),
                    accountType,
                    status,
                    page,
                    limit: 10,
               });

               setAccounts(response?.accounts || []);

               setPagination({
                    total: response?.pagination?.total || 0,
                    page: response?.pagination?.page || 1,
                    limit: response?.pagination?.limit || 10,
                    totalPages: response?.pagination?.totalPages || 1,
               });

               // Summary tabhi show hogi jab backend actual aggregate summary bhejega.
               setSummary(response?.summary || response?.stats || null);
          } catch (error) {
               setError(getErrorMessage(error));
               setAccounts([]);
          } finally {
               setLoading(false);
          }
     }, [search, accountType, status, page]);

     // Search debounce + filters + pagination
     useEffect(() => {
          const timer = setTimeout(() => {
               fetchAccounts();
          }, 400);

          return () => clearTimeout(timer);
     }, [fetchAccounts]);

     // -------------------- Fetch Account Details --------------------

     const handleViewAccount = async (accountId) => {
          try {
               setSelectedAccount(null);
               setDetailsLoading(true);

               setTransactions([]);
               setTransactionPage(1);
               setTransactionType("ALL");

               const response = await getAccountDetails(accountId);

               const account =
                    response?.account ||
                    response?.data?.account ||
                    response?.data ||
                    response;

               setSelectedAccount(account);

               // Account details open hone par first transaction page fetch karenge.
               await fetchTransactions(accountId, 1, "ALL");
          } catch (error) {
               setNotice({
                    type: "error",
                    message: getErrorMessage(error),
               });

               setSelectedAccount(null);
          } finally {
               setDetailsLoading(false);
          }
     };

     // -------------------- Fetch Account Transactions --------------------

     const fetchTransactions = async (
          accountId,
          selectedPage = transactionPage,
          selectedType = transactionType
     ) => {
          if (!accountId) return;

          try {
               setTransactionsLoading(true);

               const params = {
                    page: selectedPage,
                    limit: 10,
               };

               if (selectedType !== "ALL") {
                    params.type = selectedType;
               }

               const response = await getAccountTransactions(
                    accountId,
                    params
               );

               setTransactions(response?.transactions || []);

               setTransactionPagination({
                    total: response?.pagination?.total || 0,
                    page: response?.pagination?.page || selectedPage,
                    limit: response?.pagination?.limit || 10,
                    totalPages: response?.pagination?.totalPages || 1,
               });
          } catch (error) {
               setTransactions([]);

               setNotice({
                    type: "error",
                    message: getErrorMessage(error),
               });
          } finally {
               setTransactionsLoading(false);
          }
     };

     const handleTransactionTypeChange = (type) => {
          setTransactionType(type);
          setTransactionPage(1);

          const accountId = selectedAccount?._id || selectedAccount?.id;

          if (accountId) {
               fetchTransactions(accountId, 1, type);
          }
     };

     const handleTransactionPageChange = (nextPage) => {
          setTransactionPage(nextPage);

          const accountId = selectedAccount?._id || selectedAccount?.id;

          if (accountId) {
               fetchTransactions(accountId, nextPage, transactionType);
          }
     };

     const handleRefreshTransactions = () => {
          const accountId = selectedAccount?._id || selectedAccount?.id;

          if (accountId) {
               fetchTransactions(accountId, transactionPage, transactionType);
          }
     };

     // -------------------- Account Actions --------------------

     const handleAccountAction = async (action, accountId) => {
          const actionMessages = {
               block: "Are you sure you want to block this account?",
               unblock: "Are you sure you want to unblock this account?",
               restrict: "Are you sure you want to restrict debit transactions?",
               unrestrict: "Are you sure you want to remove the debit restriction?",
          };

          const confirmed = window.confirm(actionMessages[action]);

          if (!confirmed) return;

          try {
               setActionLoading(action);

               let response;

               switch (action) {
                    case "block":
                         response = await blockAccount(accountId);
                         break;

                    case "unblock":
                         response = await unblockAccount(accountId);
                         break;

                    case "restrict":
                         response = await restrictAccountDebit(accountId);
                         break;

                    case "unrestrict":
                         response = await unrestrictAccountDebit(accountId);
                         break;

                    default:
                         return;
               }

               setNotice({
                    type: "success",
                    message:
                         response?.message ||
                         "Account updated successfully.",
               });

               await fetchAccounts();

               // Refresh selected account details after successful action.
               const updatedAccount = await getAccountDetails(accountId);

               const account =
                    updatedAccount?.account ||
                    updatedAccount?.data?.account ||
                    updatedAccount?.data ||
                    updatedAccount;

               setSelectedAccount(account);
          } catch (error) {
               setNotice({
                    type: "error",
                    message: getErrorMessage(error),
               });
          } finally {
               setActionLoading("");
          }
     };

     // -------------------- Cash Deposit Success --------------------

     const handleDepositSuccess = async (response) => {
          const accountId = selectedAccount?._id || selectedAccount?.id;

          if (!accountId) return;

          try {
               // Refresh account balance and details
               const updatedResponse = await getAccountDetails(accountId);

               const updatedAccount =
                    updatedResponse?.account ||
                    updatedResponse?.data?.account ||
                    updatedResponse?.data ||
                    updatedResponse;

               setSelectedAccount(updatedAccount);

               // Refresh transaction history
               await fetchTransactions(
                    accountId,
                    transactionPage,
                    transactionType
               );

               // Refresh accounts list and summary
               await fetchAccounts();

               setNotice({
                    type: "success",
                    message:
                         response?.message ||
                         "Cash deposited successfully.",
               });
          } catch (error) {
               setNotice({
                    type: "error",
                    message:
                         "Deposit was successful, but account details could not be refreshed. Please refresh the account.",
               });
          }
     };

     // -------------------- Filter Handlers --------------------

     const handleSearchChange = (value) => {
          setSearch(value);
          setPage(1);
     };

     const handleAccountTypeChange = (value) => {
          setAccountType(value);
          setPage(1);
     };

     const handleStatusChange = (value) => {
          setStatus(value);
          setPage(1);
     };

     const handleResetFilters = () => {
          setSearch("");
          setAccountType("ALL");
          setStatus("ALL");
          setPage(1);
     };

     // -------------------- Close Details Panel --------------------

     const handleCloseDetails = () => {
          setSelectedAccount(null);
          setTransactions([]);
          setTransactionPage(1);
          setTransactionType("ALL");
     };

     // -------------------- Notice Auto Clear --------------------

     useEffect(() => {
          if (!notice) return;

          const timer = setTimeout(() => {
               setNotice(null);
          }, 4000);

          return () => clearTimeout(timer);
     }, [notice]);

     // -------------------- Render --------------------

     return (
          <div className="min-h-screen w-full bg-[#f4f7fc]">
               <AdminSidebar />

               <div className="flex min-h-screen min-w-0 flex-col lg:ml-[270px] lg:w-[calc(100%-270px)]">
                    <AdminNavbar />

                    <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
                         {/* Page Heading */}
                         <div className="mb-6">
                              <h1 className="text-2xl font-bold text-gray-800">
                                   Manage Accounts
                              </h1>

                              <p className="mt-2 text-sm text-gray-500">
                                   Monitor customer accounts and manage account activities.
                              </p>
                         </div>

                         {/* Notification */}
                         {notice && (
                              <div
                                   className={`mb-5 rounded-xl border px-4 py-3 text-sm font-medium ${notice.type === "success"
                                        ? "border-green-200 bg-green-50 text-green-700"
                                        : "border-red-200 bg-red-50 text-red-700"
                                        }`}
                              >
                                   {notice.message}
                              </div>
                         )}

                         {/* Summary Cards */}
                         {summary && (
                              <div className="mb-6">
                                   <AccountsSummary
                                        summary={{
                                             total: summary.total ?? 0,
                                             active: summary.active ?? 0,
                                             restricted: summary.restricted ?? 0,
                                             blocked: summary.blocked ?? 0,
                                        }}
                                        loading={loading}
                                   />
                              </div>
                         )}

                         {/* Filters */}
                         <div className="mb-6">
                              <AccountsFilters
                                   search={search}
                                   accountType={accountType}
                                   status={status}
                                   onSearchChange={handleSearchChange}
                                   onAccountTypeChange={handleAccountTypeChange}
                                   onStatusChange={handleStatusChange}
                                   onReset={handleResetFilters}
                              />
                         </div>

                         {/* Error */}
                         {error && (
                              <div className="mb-5 flex flex-col gap-3 rounded-xl border border-red-200 bg-red-50 p-4 sm:flex-row sm:items-center sm:justify-between">
                                   <p className="text-sm text-red-700">
                                        {error}
                                   </p>

                                   <button
                                        type="button"
                                        onClick={fetchAccounts}
                                        className="text-sm font-semibold text-red-700 underline"
                                   >
                                        Try Again
                                   </button>
                              </div>
                         )}

                         {/* Accounts Table */}
                         <AccountsTable
                              accounts={accounts}
                              loading={loading}
                              pagination={pagination}
                              onPageChange={setPage}
                              onViewAccount={handleViewAccount}
                         />
                    </main>
               </div>

               {/* Account Details Panel */}
               {(selectedAccount || detailsLoading) && (
                    <AccountDetailsPanel
                         account={selectedAccount}
                         loading={detailsLoading}
                         onClose={handleCloseDetails}
                         onAction={handleAccountAction}
                         onDepositSuccess={handleDepositSuccess}
                         transactions={transactions}
                         transactionsLoading={transactionsLoading}
                         transactionPagination={{
                              ...transactionPagination,
                              pages: transactionPagination.totalPages,
                         }}
                         transactionPage={transactionPage}
                         transactionType={transactionType}
                         onTransactionTypeChange={handleTransactionTypeChange}
                         onTransactionPageChange={handleTransactionPageChange}
                         onRefreshTransactions={handleRefreshTransactions}
                    />
               )}
          </div>
     );
}

export default ManageAccountsPage;
