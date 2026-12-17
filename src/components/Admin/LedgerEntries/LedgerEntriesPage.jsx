
import { useCallback, useEffect, useState } from "react";
import { Download, RefreshCw, BookOpen } from "lucide-react";

import { fetchAdminLedgerEntries } from "../../../api/adminLedgerApi";

import AdminSidebar from "../SideBar/AdminSideBar";
import AdminNavbar from "../Nav Bar/AdminNavBar";

import LedgerSummaryCards from "./LedgerSummaryCards";
import LedgerFilters from "./LedgerFilters";
import LedgerTable from "./LedgerTable";
import LedgerPagination from "./LedgerPagination";

const initialFilters = {
     search: "",
     type: "ALL",
     fromDate: "",
     toDate: ""
};

const initialSummary = {
     totalEntries: 0,
     totalCredits: 0,
     totalDebits: 0
};

const initialPagination = {
     total: 0,
     page: 1,
     limit: 10,
     totalPages: 0
};

const LedgerEntriesPage = () => {
     const [entries, setEntries] = useState([]);
     const [summary, setSummary] = useState(initialSummary);
     const [pagination, setPagination] = useState(initialPagination);

     const [filters, setFilters] = useState(initialFilters);
     const [appliedFilters, setAppliedFilters] = useState(initialFilters);

     const [page, setPage] = useState(1);

     const [loading, setLoading] = useState(true);
     const [error, setError] = useState("");

     const [isSidebarOpen, setIsSidebarOpen] = useState(false);

     // Fetch ledger entries
     const fetchEntries = useCallback(async () => {
          try {
               setLoading(true);
               setError("");

               const response = await fetchAdminLedgerEntries({
                    ...appliedFilters,
                    page,
                    limit: 10
               });

               if (!response.success) {
                    throw new Error(
                         response.message || "Unable to fetch ledger entries."
                    );
               }

               setEntries(response.ledgerEntries || []);
               setSummary(response.summary || initialSummary);
               setPagination(response.pagination || initialPagination);

          } catch (err) {
               console.error("Ledger Entries Error:", err);

               setEntries([]);
               setSummary(initialSummary);
               setPagination(initialPagination);

               setError(
                    err.response?.data?.message ||
                    err.message ||
                    "Something went wrong while fetching ledger entries."
               );

          } finally {
               setLoading(false);
          }
     }, [appliedFilters, page]);

     useEffect(() => {
          fetchEntries();
     }, [fetchEntries]);

     // Apply filters
     const handleApplyFilters = () => {
          setPage(1);
          setAppliedFilters({ ...filters });
     };

     // Reset filters
     const handleResetFilters = () => {
          setFilters(initialFilters);
          setPage(1);
          setAppliedFilters({ ...initialFilters });
     };

     // Export CSV
     const handleExportCSV = () => {
          if (!entries.length) return;

          const headers = [
               "Ledger Entry ID",
               "Account Holder",
               "Account Number",
               "Transaction ID",
               "Transaction Type",
               "Entry Type",
               "Amount",
               "Date"
          ];

          const rows = entries.map((entry) => {
               const account = entry.account || {};
               const transaction = entry.transaction || {};

               return [
                    entry._id,
                    entry.accountHolder || account.accountHolder || "",
                    entry.accountNumber || account.accountNumber || "",
                    transaction._id || entry.transaction || "",
                    transaction.transactionType || "",
                    entry.type || "",
                    entry.amount || 0,
                    entry.createdAt || ""
               ];
          });

          const escapeCSV = (value) => {
               const text = String(value ?? "");
               return `"${text.replace(/"/g, '""')}"`;
          };

          const csvContent = [
               headers.map(escapeCSV).join(","),
               ...rows.map((row) => row.map(escapeCSV).join(","))
          ].join("\n");

          const blob = new Blob(
               ["\uFEFF" + csvContent],
               { type: "text/csv;charset=utf-8;" }
          );

          const url = URL.createObjectURL(blob);
          const link = document.createElement("a");

          link.href = url;
          link.download = `ledger-entries-page-${page}.csv`;

          document.body.appendChild(link);
          link.click();
          link.remove();

          URL.revokeObjectURL(url);
     };

     return (
          <div className="min-h-screen bg-[#f4f7fc]">

               {/* Admin Sidebar */}
               <AdminSidebar
                    isSidebarOpen={isSidebarOpen}
                    setIsSidebarOpen={setIsSidebarOpen}
               />

               {/* Main Section */}
               <div className="min-h-screen w-full lg:ml-[270px] lg:w-[calc(100%-270px)]">

                    {/* Admin Navbar */}
                    <div className="sticky top-0 z-30">
                         <AdminNavbar />
                    </div>

                    {/* Page Content */}
                    <main className="w-full min-w-0 p-4 sm:p-6 lg:p-8">

                         {/* Page Header */}
                         <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-7">

                              <div className="flex items-center gap-3">
                                   <div className="w-12 h-12 shrink-0 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center">
                                        <BookOpen size={24} />
                                   </div>

                                   <div>
                                        <h1 className="text-2xl font-bold text-slate-800">
                                             Ledger Entries
                                        </h1>

                                        <p className="text-sm text-slate-500 mt-1">
                                             Monitor all debit and credit ledger records.
                                        </p>
                                   </div>
                              </div>

                              <div className="flex flex-wrap gap-3">

                                   <button
                                        onClick={fetchEntries}
                                        disabled={loading}
                                        className="flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-slate-600 hover:bg-slate-50 transition disabled:opacity-50"
                                   >
                                        <RefreshCw
                                             size={17}
                                             className={loading ? "animate-spin" : ""}
                                        />
                                        Refresh
                                   </button>

                                   <button
                                        onClick={handleExportCSV}
                                        disabled={!entries.length || loading}
                                        className="flex items-center justify-center gap-2 px-4 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                                   >
                                        <Download size={17} />
                                        Export CSV
                                   </button>

                              </div>
                         </div>

                         {/* Summary Cards */}
                         <div className="mb-6">
                              <LedgerSummaryCards summary={summary} />
                         </div>

                         {/* Filters */}
                         <div className="mb-6">
                              <LedgerFilters
                                   filters={filters}
                                   setFilters={setFilters}
                                   onApply={handleApplyFilters}
                                   onReset={handleResetFilters}
                              />
                         </div>

                         {/* Error */}
                         {error && (
                              <div className="mb-5 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
                                   {error}
                              </div>
                         )}

                         {/* Ledger Table */}
                         <div className="mb-5 w-full min-w-0">
                              {loading ? (
                                   <div className="bg-white border border-slate-200 rounded-2xl p-16 text-center">
                                        <RefreshCw
                                             size={28}
                                             className="animate-spin text-blue-600 mx-auto"
                                        />

                                        <p className="mt-3 text-sm text-slate-500">
                                             Loading ledger entries...
                                        </p>
                                   </div>
                              ) : !error ? (
                                   <LedgerTable entries={entries} />
                              ) : null}
                         </div>

                         {/* Pagination */}
                         {!loading && !error && (
                              <LedgerPagination
                                   pagination={pagination}
                                   onPageChange={setPage}
                              />
                         )}

                    </main>
               </div>
          </div>
     );
};

export default LedgerEntriesPage;
