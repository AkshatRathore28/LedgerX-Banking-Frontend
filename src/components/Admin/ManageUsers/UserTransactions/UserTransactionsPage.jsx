
import {
     useCallback,
     useEffect,
     useMemo,
     useState,
} from "react";

import {
     RefreshCw,
     Search,
     ArrowDownLeft,
     ArrowUpRight,
     ReceiptText,
     ChevronLeft,
     ChevronRight,
} from "lucide-react";

import AxioxInstance from "../../../../api/AxioxInstance";

import UserTransactionsSkeleton from "./UserTransactionsSkeleton";

import TransactionsTable from "./TransactionsTable/TransactionsTable";
import TransactionDetails from "./TransactionDetails/TransactionDetails";

import {
     TRANSACTION_STATUS_OPTIONS,
     TRANSACTION_DIRECTION_OPTIONS,
} from "./userTransactions.config";

const PAGE_LIMIT = 10;

const UserTransactionsPage = ({ userId }) => {
     const [transactions, setTransactions] = useState([]);
     const [loading, setLoading] = useState(true);
     const [refreshing, setRefreshing] = useState(false);
     const [error, setError] = useState("");

     const [search, setSearch] = useState("");
     const [statusFilter, setStatusFilter] = useState("ALL");
     const [directionFilter, setDirectionFilter] = useState("ALL");

     const [selectedTransaction, setSelectedTransaction] = useState(null);

     const [pagination, setPagination] = useState({
          total: 0,
          page: 1,
          limit: PAGE_LIMIT,
          totalPages: 0,
     });

     const fetchTransactions = useCallback(
          async (pageNumber = 1, isRefresh = false) => {
               if (!userId) {
                    setTransactions([]);
                    setLoading(false);
                    setError("Customer ID is missing.");
                    return;
               }

               try {
                    if (isRefresh) {
                         setRefreshing(true);
                    } else {
                         setLoading(true);
                    }

                    setError("");

                    const response = await AxioxInstance.get(
                         `/admin/users/${userId}/transactions`,
                         {
                              params: {
                                   page: pageNumber,
                                   limit: PAGE_LIMIT,
                              },
                         }
                    );

                    const fetchedTransactions =
                         response.data?.transactions || [];

                    setTransactions(fetchedTransactions);

                    setPagination(
                         response.data?.pagination || {
                              total: 0,
                              page: pageNumber,
                              limit: PAGE_LIMIT,
                              totalPages: 0,
                         }
                    );

                    setSelectedTransaction((current) => {
                         if (!current) return null;

                         return (
                              fetchedTransactions.find(
                                   (transaction) =>
                                        transaction._id === current._id
                              ) || null
                         );
                    });
               } catch (err) {
                    setError(
                         err.response?.data?.message ||
                         "Unable to fetch customer transactions."
                    );
               } finally {
                    setLoading(false);
                    setRefreshing(false);
               }
          },
          [userId]
     );

     useEffect(() => {
          setTransactions([]);
          setSelectedTransaction(null);
          setSearch("");
          setStatusFilter("ALL");
          setDirectionFilter("ALL");

          setPagination({
               total: 0,
               page: 1,
               limit: PAGE_LIMIT,
               totalPages: 0,
          });

          fetchTransactions(1);
     }, [fetchTransactions]);

     const filteredTransactions = useMemo(() => {
          const normalizedSearch = search.trim().toLowerCase();

          return transactions.filter((transaction) => {
               const matchesStatus =
                    statusFilter === "ALL" ||
                    transaction.status === statusFilter;

               const matchesDirection =
                    directionFilter === "ALL" ||
                    transaction.direction === directionFilter;

               const searchableValues = [
                    transaction._id,
                    transaction.senderAccount?.accountNumber,
                    transaction.receiverAccount?.accountNumber,
                    transaction.senderAccountHolder,
                    transaction.receiverAccountHolder,
                    transaction.amount,
                    transaction.status,
                    transaction.direction,
               ];

               const matchesSearch =
                    !normalizedSearch ||
                    searchableValues.some((value) =>
                         String(value || "")
                              .toLowerCase()
                              .includes(normalizedSearch)
                    );

               return (
                    matchesStatus &&
                    matchesDirection &&
                    matchesSearch
               );
          });
     }, [
          transactions,
          search,
          statusFilter,
          directionFilter,
     ]);

     const currentPageDebit = transactions
          .filter((transaction) => transaction.direction === "DEBIT")
          .reduce(
               (total, transaction) => total + Number(transaction.amount || 0),
               0
          );

     const currentPageCredit = transactions
          .filter((transaction) => transaction.direction === "CREDIT")
          .reduce(
               (total, transaction) => total + Number(transaction.amount || 0),
               0
          );

     const handlePageChange = (nextPage) => {
          if (
               nextPage < 1 ||
               nextPage > pagination.totalPages ||
               nextPage === pagination.page
          ) {
               return;
          }

          setSelectedTransaction(null);
          fetchTransactions(nextPage);
     };

     const handleRefresh = () => {
          fetchTransactions(pagination.page, true);
     };

     if (loading) {
          return <UserTransactionsSkeleton />;
     }

     return (
          <div className="flex flex-col gap-6">
               {/* Header */}
               <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                         <h2 className="text-xl font-bold text-gray-800">
                              Customer Transactions
                         </h2>

                         <p className="mt-1 text-sm text-gray-400">
                              View and inspect the customer's transaction history.
                         </p>
                    </div>

                    <button
                         type="button"
                         onClick={handleRefresh}
                         disabled={refreshing}
                         className="inline-flex items-center gap-2 rounded-xl border border-blue-100 bg-white px-4 py-2.5 text-sm font-semibold text-blue-600 transition hover:bg-blue-50 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                         <RefreshCw
                              size={16}
                              className={refreshing ? "animate-spin" : ""}
                         />

                         Refresh
                    </button>
               </div>

               {/* Error */}
               {error && (
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-100 bg-red-50 px-4 py-3">
                         <p className="text-sm text-red-600">
                              {error}
                         </p>

                         <button
                              type="button"
                              onClick={() => fetchTransactions(pagination.page)}
                              className="text-sm font-semibold text-red-700 underline"
                         >
                              Try again
                         </button>
                    </div>
               )}

               {/* Summary Cards */}
               <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                         <div className="flex items-center justify-between">
                              <p className="text-sm text-gray-500">
                                   Total Transactions
                              </p>

                              <ReceiptText
                                   className="text-blue-500"
                                   size={20}
                              />
                         </div>

                         <p className="mt-3 text-2xl font-bold text-gray-800">
                              {pagination.total}
                         </p>
                    </div>

                    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                         <div className="flex items-center justify-between">
                              <p className="text-sm text-gray-500">
                                   Debit on Current Page
                              </p>

                              <ArrowUpRight
                                   className="text-red-500"
                                   size={20}
                              />
                         </div>

                         <p className="mt-3 text-2xl font-bold text-red-600">
                              ₹{currentPageDebit.toLocaleString("en-IN", {
                                   minimumFractionDigits: 2,
                                   maximumFractionDigits: 2,
                              })}
                         </p>

                         <p className="mt-1 text-xs text-gray-400">
                              Current page only
                         </p>
                    </div>

                    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                         <div className="flex items-center justify-between">
                              <p className="text-sm text-gray-500">
                                   Credit on Current Page
                              </p>

                              <ArrowDownLeft
                                   className="text-green-500"
                                   size={20}
                              />
                         </div>

                         <p className="mt-3 text-2xl font-bold text-green-600">
                              ₹{currentPageCredit.toLocaleString("en-IN", {
                                   minimumFractionDigits: 2,
                                   maximumFractionDigits: 2,
                              })}
                         </p>

                         <p className="mt-1 text-xs text-gray-400">
                              Current page only
                         </p>
                    </div>
               </div>

               {/* Filters */}
               <div className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-4 lg:flex-row">
                    <div className="relative flex-1">
                         <Search
                              size={17}
                              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                         />

                         <input
                              type="text"
                              value={search}
                              onChange={(event) => setSearch(event.target.value)}
                              placeholder="Search transaction ID or account number..."
                              className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-50"
                         />
                    </div>

                    <select
                         value={directionFilter}
                         onChange={(event) =>
                              setDirectionFilter(event.target.value)
                         }
                         className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-600 outline-none focus:border-blue-400"
                    >
                         {TRANSACTION_DIRECTION_OPTIONS.map((direction) => (
                              <option key={direction} value={direction}>
                                   {direction === "ALL"
                                        ? "All Directions"
                                        : direction}
                              </option>
                         ))}
                    </select>

                    <select
                         value={statusFilter}
                         onChange={(event) =>
                              setStatusFilter(event.target.value)
                         }
                         className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-600 outline-none focus:border-blue-400"
                    >
                         {TRANSACTION_STATUS_OPTIONS.map((status) => (
                              <option key={status} value={status}>
                                   {status === "ALL"
                                        ? "All Statuses"
                                        : status}
                              </option>
                         ))}
                    </select>
               </div>

               {/* Table */}
               <TransactionsTable
                    transactions={filteredTransactions}
                    selectedTransactionId={selectedTransaction?._id}
                    onSelectTransaction={setSelectedTransaction}
               />

               {/* Pagination */}
               {pagination.totalPages > 1 && (
                    <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gray-100 bg-white px-5 py-4">
                         <p className="text-sm text-gray-500">
                              Page{" "}
                              <span className="font-semibold text-gray-800">
                                   {pagination.page}
                              </span>{" "}
                              of{" "}
                              <span className="font-semibold text-gray-800">
                                   {pagination.totalPages}
                              </span>

                              <span className="ml-2 text-gray-400">
                                   ({pagination.total} transactions)
                              </span>
                         </p>

                         <div className="flex items-center gap-2">
                              <button
                                   type="button"
                                   onClick={() =>
                                        handlePageChange(pagination.page - 1)
                                   }
                                   disabled={pagination.page <= 1}
                                   className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                              >
                                   <ChevronLeft size={16} />
                                   Previous
                              </button>

                              <button
                                   type="button"
                                   onClick={() =>
                                        handlePageChange(pagination.page + 1)
                                   }
                                   disabled={
                                        pagination.page >= pagination.totalPages
                                   }
                                   className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                              >
                                   Next
                                   <ChevronRight size={16} />
                              </button>
                         </div>
                    </div>
               )}

               {/* Details */}
               {selectedTransaction && (
                    <TransactionDetails
                         transaction={selectedTransaction}
                         onClose={() => setSelectedTransaction(null)}
                    />
               )}

               {/* Search / Filter result count */}
               {transactions.length > 0 && (
                    <p className="text-right text-xs text-gray-400">
                         Showing {filteredTransactions.length} of{" "}
                         {transactions.length} transactions on this page
                    </p>
               )}
          </div>
     );
};

export default UserTransactionsPage;
