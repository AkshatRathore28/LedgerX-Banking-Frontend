
import { useCallback, useEffect, useMemo, useState } from "react";
import { RefreshCw, Search, CreditCard } from "lucide-react";

import AxioxInstance from "../../../../api/AxioxInstance";

import UserCardsSkeleton from "./UserCardsSkeleton";
import CardsTable from "./CardsTable/CardsTable";
import CardDetails from "./CardDetails/CardDetails";

import { CARD_STATUS_OPTIONS } from "./userCards.config";

const UserCardsPage = ({ userId }) => {
     const [cards, setCards] = useState([]);
     const [loading, setLoading] = useState(true);
     const [refreshing, setRefreshing] = useState(false);
     const [error, setError] = useState("");

     const [search, setSearch] = useState("");
     const [statusFilter, setStatusFilter] = useState("ALL");
     const [selectedCard, setSelectedCard] = useState(null);

     const fetchUserCards = useCallback(async (isRefresh = false) => {
          if (!userId) {
               setCards([]);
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
                    `/admin/users/${userId}/cards`
               );

               const fetchedCards = response.data?.cards || [];

               setCards(fetchedCards);

               setSelectedCard((current) => {
                    if (!current) return null;

                    return (
                         fetchedCards.find((card) => card._id === current._id) ||
                         null
                    );
               });
          } catch (err) {
               setError(
                    err.response?.data?.message ||
                    "Unable to fetch customer cards."
               );
          } finally {
               setLoading(false);
               setRefreshing(false);
          }
     }, [userId]);

     useEffect(() => {
          fetchUserCards();
     }, [fetchUserCards]);

     const filteredCards = useMemo(() => {
          const normalizedSearch = search.trim().toLowerCase();

          return cards.filter((card) => {
               const matchesStatus =
                    statusFilter === "ALL" ||
                    card.status === statusFilter;

               const matchesSearch =
                    !normalizedSearch ||
                    [
                         card.cardHolderName,
                         card.cardType,
                         card.cardNetwork,
                         card.cardNumberLast4,
                         card.account?.accountNumber,
                    ].some((value) =>
                         String(value || "")
                              .toLowerCase()
                              .includes(normalizedSearch)
                    );

               return matchesStatus && matchesSearch;
          });
     }, [cards, search, statusFilter]);

     const activeCards = cards.filter(
          (card) => card.status === "ACTIVE"
     ).length;

     const blockedCards = cards.filter(
          (card) => card.status === "BLOCKED"
     ).length;

     if (loading) {
          return <UserCardsSkeleton />;
     }

     return (
          <div className="flex flex-col gap-6">
               <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                         <h2 className="text-xl font-bold text-gray-800">
                              Customer Cards
                         </h2>
                         <p className="mt-1 text-sm text-gray-400">
                              View and inspect cards associated with this customer.
                         </p>
                    </div>

                    <button
                         type="button"
                         onClick={() => fetchUserCards(true)}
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

               {error && (
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-100 bg-red-50 px-4 py-3">
                         <p className="text-sm text-red-600">{error}</p>

                         <button
                              type="button"
                              onClick={() => fetchUserCards()}
                              className="text-sm font-semibold text-red-700 underline"
                         >
                              Try again
                         </button>
                    </div>
               )}

               <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                         <div className="flex items-center justify-between">
                              <p className="text-sm text-gray-500">Total Cards</p>
                              <CreditCard className="text-blue-500" size={20} />
                         </div>
                         <p className="mt-3 text-2xl font-bold text-gray-800">
                              {cards.length}
                         </p>
                    </div>

                    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                         <p className="text-sm text-gray-500">Active Cards</p>
                         <p className="mt-3 text-2xl font-bold text-green-600">
                              {activeCards}
                         </p>
                    </div>

                    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
                         <p className="text-sm text-gray-500">Blocked Cards</p>
                         <p className="mt-3 text-2xl font-bold text-red-600">
                              {blockedCards}
                         </p>
                    </div>
               </div>

               <div className="flex flex-col gap-3 rounded-2xl border border-gray-100 bg-white p-4 sm:flex-row">
                    <div className="relative flex-1">
                         <Search
                              size={17}
                              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                         />

                         <input
                              type="text"
                              value={search}
                              onChange={(event) => setSearch(event.target.value)}
                              placeholder="Search card, holder, last 4 digits..."
                              className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-50"
                         />
                    </div>

                    <select
                         value={statusFilter}
                         onChange={(event) => setStatusFilter(event.target.value)}
                         className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-600 outline-none focus:border-blue-400"
                    >
                         {CARD_STATUS_OPTIONS.map((status) => (
                              <option key={status} value={status}>
                                   {status === "ALL" ? "All Statuses" : status}
                              </option>
                         ))}
                    </select>
               </div>

               <CardsTable
                    cards={filteredCards}
                    selectedCardId={selectedCard?._id}
                    onSelectCard={setSelectedCard}
               />

               {selectedCard && (
                    <CardDetails
                         card={selectedCard}
                         onClose={() => setSelectedCard(null)}
                    />
               )}

               {!error && cards.length > 0 && filteredCards.length === 0 && (
                    <p className="text-center text-sm text-gray-400">
                         No cards match your search or selected status.
                    </p>
               )}
          </div>
     );
};

export default UserCardsPage;
