
import React, { useCallback, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import SideBar from "../SideBar/SideBar";
import Navbar from "../Navbar/Navbar";
import LedgerXCard from "./LedgerXCard";
import AxiosInstance from "../../api/AxioxInstance";

import {
     CreditCard,
     Plus,
     RefreshCw,
     Clock,
     CheckCircle2,
     XCircle,
     AlertCircle,
     Wallet,
     ArrowRight,
} from "lucide-react";

const CardsPageLayout = () => {
     const navigate = useNavigate();

     const [cards, setCards] = useState([]);
     const [cardRequests, setCardRequests] = useState([]);
     const [accounts, setAccounts] = useState([]);

     const [loading, setLoading] = useState(true);
     const [error, setError] = useState("");

     const [requestingAccountId, setRequestingAccountId] = useState("");
     const [requestMessage, setRequestMessage] = useState("");
     const [requestError, setRequestError] = useState("");

     // =====================================================
     // FETCH USER CARDS, CARD REQUESTS AND ACCOUNTS
     // =====================================================

     const fetchCardsData = useCallback(async () => {
          try {
               setLoading(true);
               setError("");
               setRequestMessage("");
               setRequestError("");

               const [cardsResponse, requestsResponse, accountsResponse] =
                    await Promise.all([
                         AxiosInstance.get("/cards/myCards"),
                         AxiosInstance.get("/cards/myRequests"),
                         AxiosInstance.get("/accounts/getUserAccounts"),
                    ]);

               const cardList = cardsResponse.data?.cards || [];

               const requestList = requestsResponse.data?.requests || [];

               const accountList = Array.isArray(accountsResponse.data)
                    ? accountsResponse.data
                    : accountsResponse.data?.accounts || [];

               setCards(cardList);
               setCardRequests(requestList);
               setAccounts(accountList);

          } catch (error) {
               console.error("Fetch Cards Data Error:", error);

               setError(
                    error.response?.data?.message ||
                    "Unable to fetch your card details. Please try again."
               );
          } finally {
               setLoading(false);
          }
     }, []);

     useEffect(() => {
          fetchCardsData();
     }, [fetchCardsData]);

     // =====================================================
     // GET LATEST CARD REQUEST FOR AN ACCOUNT
     // =====================================================

     const getAccountCardRequest = (accountId) => {
          return cardRequests.find(
               (request) =>
                    String(request.account?._id || request.account) ===
                    String(accountId)
          );
     };

     // =====================================================
     // CHECK WHETHER ACCOUNT ALREADY HAS A CARD
     // =====================================================

     const hasExistingCard = (accountId) => {
          return cards.some(
               (card) =>
                    String(card.account?._id || card.account) ===
                    String(accountId)
          );
     };

     // =====================================================
     // REQUEST NEW DEBIT CARD
     // POST /api/cards/request
     // =====================================================

     const handleCardRequest = async (accountId) => {
          try {
               setRequestingAccountId(accountId);
               setRequestMessage("");
               setRequestError("");

               const response = await AxiosInstance.post(
                    "/cards/request",
                    {
                         accountId,
                    }
               );

               setRequestMessage(
                    response.data?.message ||
                    "Debit card request submitted successfully."
               );

               await fetchCardsData();

          } catch (error) {
               console.error("Card Request Error:", error);

               setRequestError(
                    error.response?.data?.message ||
                    "Unable to submit your card request. Please try again."
               );

               // Refresh data in case a request already exists
               await fetchCardsData();

          } finally {
               setRequestingAccountId("");
          }
     };

     // =====================================================
     // STATUS CONFIGURATION
     // =====================================================

     const getStatusDetails = (status) => {
          switch (status) {
               case "REQUESTED":
                    return {
                         label: "Application Pending",
                         description:
                              "Your debit card application is waiting for admin approval.",
                         icon: Clock,
                         color: "text-amber-600",
                         bg: "bg-amber-50",
                         border: "border-amber-100",
                    };

               case "REJECTED":
                    return {
                         label: "Application Rejected",
                         description:
                              "Your previous card application was rejected. You can apply again.",
                         icon: XCircle,
                         color: "text-red-600",
                         bg: "bg-red-50",
                         border: "border-red-100",
                    };

               case "APPROVED":
                    return {
                         label: "Application Approved",
                         description:
                              "Your card has been approved. Activate it to start using it.",
                         icon: CheckCircle2,
                         color: "text-green-600",
                         bg: "bg-green-50",
                         border: "border-green-100",
                    };

               default:
                    return null;
          }
     };

     // =====================================================
     // CARD APPLICATION COMPONENT
     // =====================================================

     const CardApplication = ({ account }) => {
          const request = getAccountCardRequest(account._id);

          const status = request?.status?.toUpperCase();

          const existingCard = hasExistingCard(account._id);

          const statusDetails = getStatusDetails(status);

          // A request/card already exists for this account
          if (
               existingCard ||
               status === "REQUESTED" ||
               status === "APPROVED" ||
               status === "ACTIVE" ||
               status === "FROZEN" ||
               status === "BLOCKED"
          ) {
               if (!statusDetails) return null;

               const StatusIcon = statusDetails.icon;

               return (
                    <div
                         className={`rounded-2xl border ${statusDetails.border} ${statusDetails.bg} p-5`}
                    >
                         <div className="flex items-start gap-3">
                              <div className={`p-2 rounded-xl bg-white ${statusDetails.color}`}>
                                   <StatusIcon size={22} />
                              </div>

                              <div className="flex-1 min-w-0">
                                   <h3 className={`font-semibold ${statusDetails.color}`}>
                                        {statusDetails.label}
                                   </h3>

                                   <p className="text-sm text-gray-600 mt-1">
                                        {statusDetails.description}
                                   </p>

                                   {request?.createdAt && (
                                        <p className="text-xs text-gray-500 mt-2">
                                             Applied on:{" "}
                                             {new Date(
                                                  request.createdAt
                                             ).toLocaleDateString("en-IN")}
                                        </p>
                                   )}

                                   {request?.adminRemark && (
                                        <div className="mt-3 p-3 rounded-lg bg-white/80">
                                             <p className="text-xs font-semibold text-gray-600">
                                                  Admin Remark
                                             </p>

                                             <p className="text-sm text-gray-700 mt-1">
                                                  {request.adminRemark}
                                             </p>
                                        </div>
                                   )}
                              </div>
                         </div>
                    </div>
               );
          }

          // Rejected application can be submitted again
          if (status === "REJECTED") {
               return (
                    <div className="rounded-2xl border border-red-100 bg-red-50 p-5">
                         <div className="flex items-start gap-3">
                              <div className="p-2 rounded-xl bg-white text-red-600">
                                   <XCircle size={22} />
                              </div>

                              <div className="flex-1">
                                   <h3 className="font-semibold text-red-600">
                                        Application Rejected
                                   </h3>

                                   <p className="text-sm text-gray-600 mt-1">
                                        Your previous application was rejected.
                                        You can submit a new application.
                                   </p>

                                   {request?.adminRemark && (
                                        <div className="mt-3 p-3 rounded-lg bg-white">
                                             <p className="text-xs font-semibold text-gray-600">
                                                  Admin Remark
                                             </p>

                                             <p className="text-sm text-gray-700 mt-1">
                                                  {request.adminRemark}
                                             </p>
                                        </div>
                                   )}

                                   <button
                                        type="button"
                                        onClick={() => handleCardRequest(account._id)}
                                        disabled={requestingAccountId === account._id}
                                        className="mt-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 disabled:opacity-60"
                                   >
                                        {requestingAccountId === account._id ? (
                                             <RefreshCw size={16} className="animate-spin" />
                                        ) : (
                                             <Plus size={16} />
                                        )}

                                        Apply Again
                                   </button>
                              </div>
                         </div>
                    </div>
               );
          }

          // No existing request: allow new application
          return (
               <div className="rounded-2xl border border-blue-100 bg-blue-50/60 p-5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                         <div className="flex items-start gap-3">
                              <div className="p-3 rounded-xl bg-white text-blue-600">
                                   <CreditCard size={24} />
                              </div>

                              <div>
                                   <h3 className="font-semibold text-gray-800">
                                        Apply for Debit Card
                                   </h3>

                                   <p className="text-sm text-gray-500 mt-1">
                                        Get a LedgerX VISA debit card for your{" "}
                                        {account.accountType} account.
                                   </p>
                              </div>
                         </div>

                         <button
                              type="button"
                              onClick={() => handleCardRequest(account._id)}
                              disabled={requestingAccountId === account._id}
                              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors disabled:opacity-60"
                         >
                              {requestingAccountId === account._id ? (
                                   <RefreshCw size={16} className="animate-spin" />
                              ) : (
                                   <Plus size={17} />
                              )}

                              {requestingAccountId === account._id
                                   ? "Submitting..."
                                   : "Apply Now"}
                         </button>
                    </div>
               </div>
          );
     };

     // =====================================================
     // RENDER
     // =====================================================

     const activeAccounts = accounts.filter(
          (account) => account.status?.toUpperCase() === "ACTIVE"
     );

     return (
          <div
               id="CardsPageContainer"
               className="flex min-h-screen w-full bg-gray-50"
          >
               {/* Sidebar */}
               <aside className="hidden lg:block w-1/6 min-w-56 shrink-0 sticky top-0 h-screen">
                    <SideBar />
               </aside>

               {/* Main Container */}
               <div className="flex-1 min-w-0 flex flex-col">

                    {/* Navbar */}
                    <header className="h-20 shrink-0 bg-white border-b border-gray-100 shadow-sm flex items-center px-3 sm:px-5">
                         <Navbar />
                    </header>

                    {/* Main Content */}
                    <main className="flex-1 min-w-0 flex flex-col gap-5 p-4 sm:p-5 lg:p-6">

                         {/* Heading and Actions */}
                         <section className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
                              <div>
                                   <h1 className="text-xl sm:text-2xl font-bold text-gray-800">
                                        My Cards
                                   </h1>

                                   <p className="text-sm text-gray-500 mt-1">
                                        View, manage and apply for your LedgerX debit cards.
                                   </p>
                              </div>

                              <button
                                   type="button"
                                   onClick={fetchCardsData}
                                   disabled={loading}
                                   className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-sm font-medium text-gray-600 hover:bg-gray-50 disabled:opacity-60"
                              >
                                   <RefreshCw
                                        size={16}
                                        className={loading ? "animate-spin" : ""}
                                   />

                                   Refresh
                              </button>
                         </section>

                         {/* Request Success */}
                         {requestMessage && (
                              <div className="flex items-start gap-3 p-4 rounded-xl bg-green-50 border border-green-100">
                                   <CheckCircle2
                                        size={20}
                                        className="text-green-600 shrink-0"
                                   />

                                   <p className="text-sm text-green-700">
                                        {requestMessage}
                                   </p>
                              </div>
                         )}

                         {/* Request Error */}
                         {requestError && (
                              <div className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-100">
                                   <AlertCircle
                                        size={20}
                                        className="text-red-600 shrink-0"
                                   />

                                   <p className="text-sm text-red-600">
                                        {requestError}
                                   </p>
                              </div>
                         )}

                         {/* Loading */}
                         {loading ? (
                              <div className="bg-white rounded-2xl border border-gray-100 p-10 text-center text-gray-500">
                                   <RefreshCw
                                        size={25}
                                        className="mx-auto animate-spin text-blue-500"
                                   />

                                   <p className="mt-3">
                                        Loading your cards...
                                   </p>
                              </div>
                         ) : error ? (
                              /* Error */
                              <div className="bg-red-50 border border-red-100 rounded-xl p-5 text-red-600">
                                   <p>{error}</p>

                                   <button
                                        type="button"
                                        onClick={fetchCardsData}
                                        className="mt-3 underline font-semibold text-sm"
                                   >
                                        Try Again
                                   </button>
                              </div>
                         ) : (
                              <>
                                   {/* Existing Cards */}
                                   {cards.length > 0 && (
                                        <section className="bg-white border border-gray-100 rounded-2xl shadow-sm p-4 sm:p-6 lg:p-8">
                                             <div className="mb-6">
                                                  <h2 className="text-lg font-bold text-gray-800">
                                                       Your LedgerX Cards
                                                  </h2>

                                                  <p className="text-sm text-gray-500 mt-1">
                                                       View and manage your issued debit cards.
                                                  </p>
                                             </div>

                                             <LedgerXCard
                                                  cards={cards}
                                                  onRefresh={fetchCardsData}
                                             />
                                        </section>
                                   )}

                                   {/* Card Applications */}
                                   <section className="bg-white border border-gray-100 rounded-2xl shadow-sm p-4 sm:p-6 lg:p-8">
                                        <div className="mb-6">
                                             <h2 className="text-lg font-bold text-gray-800">
                                                  Card Applications
                                             </h2>

                                             <p className="text-sm text-gray-500 mt-1">
                                                  Apply for a debit card using your active bank account.
                                             </p>
                                        </div>

                                        {activeAccounts.length > 0 ? (
                                             <div className="space-y-4">
                                                  {activeAccounts.map((account) => (
                                                       <CardApplication
                                                            key={account._id}
                                                            account={account}
                                                       />
                                                  ))}
                                             </div>
                                        ) : (
                                             <div className="py-10 text-center rounded-xl bg-gray-50 border border-gray-100">
                                                  <Wallet
                                                       size={36}
                                                       className="mx-auto text-gray-300"
                                                  />

                                                  <h3 className="mt-3 font-semibold text-gray-700">
                                                       No Active Bank Account
                                                  </h3>

                                                  <p className="text-sm text-gray-500 mt-1">
                                                       You need an active bank account before applying for a debit card.
                                                  </p>

                                                  <button
                                                       type="button"
                                                       onClick={() => navigate("/accounts")}
                                                       className="inline-flex items-center gap-2 mt-5 px-4 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700"
                                                  >
                                                       View My Accounts
                                                       <ArrowRight size={16} />
                                                  </button>
                                             </div>
                                        )}
                                   </section>
                              </>
                         )}
                    </main>
               </div>
          </div>
     );
};

export default CardsPageLayout;
