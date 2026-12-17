
import React, { useCallback, useEffect, useState } from "react";
import {
     CreditCard,
     FilePlus2,
     FileClock,
     ChevronLeft,
     ChevronRight,
     RefreshCw,
     AlertCircle,
} from "lucide-react";

// Existing Admin Layout
import AdminSideBar from "../SideBar/AdminSideBar";
import AdminNavBar from "../Nav Bar/AdminNavBar";

// Manage Cards Components
import cardService from "./cardService";
import CardStats from "./CardStats";
import CardFilters from "./CardFilters";
import CardsTable from "./CardsTable";
import CardDetailsPanel from "./CardDetailsPanel";
import CardOpeningRequests from "./CardOpeningRequests";
import ClosureRequests from "./ClosureRequests";
import ReviewClosureModal from "./ReviewClosureModal";

const initialFilters = {
     search: "",
     status: "ALL",
     cardType: "ALL",
};

const extractArray = (response, possibleKeys = []) => {
     const sources = [
          response,
          response?.data,
          response?.result,
          response?.data?.data,
     ].filter(Boolean);

     for (const source of sources) {
          if (Array.isArray(source)) return source;

          for (const key of possibleKeys) {
               if (Array.isArray(source?.[key])) return source[key];
          }
     }

     return [];
};

const extractPagination = (response) => {
     return (
          response?.pagination ||
          response?.data?.pagination ||
          response?.result?.pagination ||
          {}
     );
};

const ManageCardsPage = () => {
     const [activeTab, setActiveTab] = useState("cards");

     const [stats, setStats] = useState({});
     const [cards, setCards] = useState([]);
     const [openingRequests, setOpeningRequests] = useState([]);
     const [closureRequests, setClosureRequests] = useState([]);

     const [filters, setFilters] = useState(initialFilters);

     const [page, setPage] = useState(1);
     const [limit] = useState(10);
     const [pagination, setPagination] = useState({});

     const [statsLoading, setStatsLoading] = useState(true);
     const [cardsLoading, setCardsLoading] = useState(true);
     const [openingLoading, setOpeningLoading] = useState(false);
     const [closureLoading, setClosureLoading] = useState(false);

     const [pageError, setPageError] = useState("");

     const [selectedCard, setSelectedCard] = useState(null);
     const [detailsLoading, setDetailsLoading] = useState(false);

     const [selectedClosureRequest, setSelectedClosureRequest] = useState(null);
     const [closureAction, setClosureAction] = useState("");
     const [reviewLoading, setReviewLoading] = useState(false);

     // ------------------------------------
     // Fetch Card Statistics
     // ------------------------------------
     const fetchStats = useCallback(async () => {
          try {
               setStatsLoading(true);

               const response = await cardService.getStats();
               setStats(response?.data || response?.stats || response || {});
          } catch (error) {
               console.error("Card stats error:", error);
          } finally {
               setStatsLoading(false);
          }
     }, []);

     // ------------------------------------
     // Fetch All Cards
     // ------------------------------------
     const fetchCards = useCallback(async () => {
          try {
               setCardsLoading(true);
               setPageError("");

               const params = {
                    page,
                    limit,
               };

               if (filters.status !== "ALL") {
                    params.status = filters.status;
               }

               if (filters.cardType !== "ALL") {
                    params.cardType = filters.cardType;
               }

               if (filters.search.trim()) {
                    params.search = filters.search.trim();
               }

               const response = await cardService.getCards(params);

               setCards(
                    extractArray(response, ["cards", "results", "items"])
               );

               setPagination(extractPagination(response));
          } catch (error) {
               setPageError(
                    error.response?.data?.message || "Unable to load cards."
               );
               setCards([]);
          } finally {
               setCardsLoading(false);
          }
     }, [page, limit, filters]);

     // ------------------------------------
     // Fetch Opening Requests
     // ------------------------------------
     const fetchOpeningRequests = useCallback(async () => {
          try {
               setOpeningLoading(true);

               const response = await cardService.getOpeningRequests({
                    page: 1,
                    limit: 50,
               });

               setOpeningRequests(
                    extractArray(response, ["requests", "cards", "results", "items"])
               );
          } catch (error) {
               setPageError(
                    error.response?.data?.message ||
                    "Unable to load card opening requests."
               );
               setOpeningRequests([]);
          } finally {
               setOpeningLoading(false);
          }
     }, []);

     // ------------------------------------
     // Fetch Closure Requests
     // ------------------------------------
     const fetchClosureRequests = useCallback(async () => {
          try {
               setClosureLoading(true);

               const response = await cardService.getClosureRequests({
                    page: 1,
                    limit: 50,
               });

               setClosureRequests(
                    extractArray(response, ["requests", "cards", "results", "items"])
               );
          } catch (error) {
               setPageError(
                    error.response?.data?.message ||
                    "Unable to load card closure requests."
               );
               setClosureRequests([]);
          } finally {
               setClosureLoading(false);
          }
     }, []);

     // ------------------------------------
     // Initial Load
     // ------------------------------------
     useEffect(() => {
          fetchStats();
          fetchCards();
     }, [fetchStats, fetchCards]);

     // Load request data when its tab is opened
     useEffect(() => {
          if (activeTab === "opening") {
               fetchOpeningRequests();
          }

          if (activeTab === "closure") {
               fetchClosureRequests();
          }
     }, [
          activeTab,
          fetchOpeningRequests,
          fetchClosureRequests,
     ]);

     // ------------------------------------
     // Refresh Current View
     // ------------------------------------
     const refreshCurrentView = async () => {
          await fetchStats();

          if (activeTab === "cards") {
               await fetchCards();
          } else if (activeTab === "opening") {
               await fetchOpeningRequests();
          } else if (activeTab === "closure") {
               await fetchClosureRequests();
          }
     };

     // ------------------------------------
     // Search / Filter
     // ------------------------------------
     const handleSearch = () => {
          setPage(1);
          // fetchCards runs after page state update.
          // If page is already 1, its dependency will not change.
          // In that case call it directly.
          if (page === 1) {
               fetchCards();
          }
     };

     const handleResetFilters = () => {
          setFilters(initialFilters);
          setPage(1);
     };

     // ------------------------------------
     // Pagination
     // ------------------------------------
     const totalPages = Number(
          pagination.totalPages ||
          pagination.pages ||
          Math.ceil(
               Number(pagination.total || pagination.totalCards || 0) / limit
          ) ||
          1
     );

     const currentPage = Number(pagination.page || page);

     // ------------------------------------
     // View Card Details
     // ------------------------------------
     const handleViewCard = async (cardId) => {
          try {
               setSelectedCard(null);
               setDetailsLoading(true);

               const response = await cardService.getCardDetails(cardId);

               const detail =
                    response?.card ||
                    response?.data?.card ||
                    response?.data ||
                    response;

               setSelectedCard(detail);
          } catch (error) {
               setPageError(
                    error.response?.data?.message ||
                    "Unable to load card details."
               );
          } finally {
               setDetailsLoading(false);
          }
     };

     // ------------------------------------
     // Review Closure Request
     // ------------------------------------
     const openClosureReview = (request, action) => {
          setSelectedClosureRequest(request);
          setClosureAction(action);
     };

     const closeClosureReview = () => {
          if (reviewLoading) return;

          setSelectedClosureRequest(null);
          setClosureAction("");
     };

     const submitClosureReview = async (payload) => {
          if (!selectedClosureRequest?._id) return;

          try {
               setReviewLoading(true);

               await cardService.reviewClosureRequest(
                    selectedClosureRequest._id,
                    payload
               );

               setSelectedClosureRequest(null);
               setClosureAction("");

               await Promise.all([
                    fetchClosureRequests(),
                    fetchStats(),
                    fetchCards(),
               ]);
          } catch (error) {
               setPageError(
                    error.response?.data?.message ||
                    "Unable to review closure request."
               );
          } finally {
               setReviewLoading(false);
          }
     };

     const tabs = [
          { id: "cards", label: "All Cards", icon: CreditCard },
          { id: "opening", label: "Opening Requests", icon: FilePlus2 },
          { id: "closure", label: "Closure Requests", icon: FileClock },
     ];

     return (
          <div className="min-h-screen w-full bg-[#f4f7fc]">
               {/* Sidebar is included here permanently */}
               <AdminSideBar />

               {/* Main content reserves sidebar width on desktop */}
               <div className="flex min-h-screen min-w-0 w-full flex-col lg:ml-[270px] lg:w-[calc(100%-270px)]">
                    {/* Navbar is included here permanently */}
                    <AdminNavBar />

                    <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
                         {/* Page Header */}
                         <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                              <div>
                                   <h1 className="text-2xl font-bold text-gray-800 sm:text-3xl">
                                        Manage Cards
                                   </h1>
                                   <p className="mt-2 text-sm text-gray-500">
                                        Manage card applications, issued cards and closure requests.
                                   </p>
                              </div>

                              <button
                                   onClick={refreshCurrentView}
                                   className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-semibold text-gray-600 shadow-sm transition hover:bg-gray-50"
                              >
                                   <RefreshCw size={16} />
                                   Refresh Data
                              </button>
                         </div>

                         {/* Error Message */}
                         {pageError && (
                              <div className="mb-5 flex items-start gap-3 rounded-xl border border-red-100 bg-red-50 p-4 text-sm text-red-700">
                                   <AlertCircle size={18} className="mt-0.5 shrink-0" />
                                   <div className="min-w-0 flex-1">{pageError}</div>
                                   <button
                                        onClick={() => setPageError("")}
                                        className="font-semibold"
                                   >
                                        Dismiss
                                   </button>
                              </div>
                         )}

                         {/* Statistics */}
                         <section className="mb-7">
                              <CardStats stats={stats} loading={statsLoading} />
                         </section>

                         {/* Tabs */}
                         <div className="mb-5 overflow-x-auto">
                              <div className="flex min-w-max gap-2 rounded-xl border border-gray-100 bg-white p-2 shadow-sm">
                                   {tabs.map((tab) => {
                                        const Icon = tab.icon;
                                        const isActive = activeTab === tab.id;

                                        return (
                                             <button
                                                  key={tab.id}
                                                  onClick={() => {
                                                       setActiveTab(tab.id);
                                                       setPageError("");
                                                  }}
                                                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-3 text-sm font-semibold transition ${isActive
                                                            ? "bg-blue-600 text-white shadow-sm"
                                                            : "text-gray-500 hover:bg-blue-50 hover:text-blue-700"
                                                       }`}
                                             >
                                                  <Icon size={17} />
                                                  {tab.label}
                                             </button>
                                        );
                                   })}
                              </div>
                         </div>

                         {/* All Cards Tab */}
                         {activeTab === "cards" && (
                              <section className="space-y-5">
                                   <CardFilters
                                        filters={filters}
                                        onChange={setFilters}
                                        onSearch={handleSearch}
                                        onReset={handleResetFilters}
                                   />

                                   <CardsTable
                                        cards={cards}
                                        loading={cardsLoading}
                                        onView={handleViewCard}
                                        onRefresh={refreshCurrentView}
                                   />

                                   {/* Pagination */}
                                   <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border border-gray-100 bg-white p-4 sm:flex-row">
                                        <p className="text-sm text-gray-500">
                                             Page{" "}
                                             <span className="font-semibold text-gray-800">
                                                  {currentPage}
                                             </span>{" "}
                                             of{" "}
                                             <span className="font-semibold text-gray-800">
                                                  {Math.max(totalPages, 1)}
                                             </span>
                                        </p>

                                        <div className="flex items-center gap-2">
                                             <button
                                                  disabled={page <= 1 || cardsLoading}
                                                  onClick={() => setPage((previous) => previous - 1)}
                                                  className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                                             >
                                                  <ChevronLeft size={16} />
                                                  Previous
                                             </button>

                                             <button
                                                  disabled={
                                                       cardsLoading ||
                                                       (pagination.totalPages
                                                            ? page >= Number(pagination.totalPages)
                                                            : cards.length < limit)
                                                  }
                                                  onClick={() => setPage((previous) => previous + 1)}
                                                  className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                                             >
                                                  Next
                                                  <ChevronRight size={16} />
                                             </button>
                                        </div>
                                   </div>
                              </section>
                         )}

                         {/* Opening Requests Tab */}
                         {activeTab === "opening" && (
                              <CardOpeningRequests
                                   requests={openingRequests}
                                   loading={openingLoading}
                                   onRefresh={async () => {
                                        await Promise.all([
                                             fetchOpeningRequests(),
                                             fetchStats(),
                                        ]);
                                   }}
                              />
                         )}

                         {/* Closure Requests Tab */}
                         {activeTab === "closure" && (
                              <ClosureRequests
                                   requests={closureRequests}
                                   loading={closureLoading}
                                   onRefresh={fetchClosureRequests}
                                   onReview={openClosureReview}
                              />
                         )}
                    </main>
               </div>

               {/* Card Details Panel */}
               {(selectedCard || detailsLoading) && (
                    <CardDetailsPanel
                         card={selectedCard}
                         loading={detailsLoading}
                         onClose={() => setSelectedCard(null)}
                         onRefresh={async () => {
                              await Promise.all([
                                   fetchCards(),
                                   fetchStats(),
                              ]);

                              if (selectedCard?._id) {
                                   await handleViewCard(selectedCard._id);
                              }
                         }}
                    />
               )}

               {/* Closure Review Modal */}
               {selectedClosureRequest && (
                    <ReviewClosureModal
                         request={selectedClosureRequest}
                         action={closureAction}
                         loading={reviewLoading}
                         onClose={closeClosureReview}
                         onSubmit={submitClosureReview}
                    />
               )}
          </div>
     );
};

export default ManageCardsPage;
