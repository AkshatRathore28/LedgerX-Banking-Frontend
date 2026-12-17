import React, { useState } from "react";
import axiosInstance from "../../api/AxioxInstance";

const LedgerXCard = ({ cards = [], onRefresh }) => {
     const [processingCardId, setProcessingCardId] = useState(null);
     const [feedback, setFeedback] = useState({
          cardId: null,
          type: "",
          message: "",
     });

     // Generate PIN useStates
     const [showPinForm, setShowPinForm] = useState(null);
     const [pin, setPin] = useState("");
     const [confirmPin, setConfirmPin] = useState("");

     // Change PIN useStates
     const [showChangePinForm, setShowChangePinForm] = useState(null);
     const [oldPin, setOldPin] = useState("");
     const [newPin, setNewPin] = useState("");
     const [confirmNewPin, setConfirmNewPin] = useState("");

     // Forgot PIN useStates
     const [showForgotPinForm, setShowForgotPinForm] = useState(null);
     const [forgotPinOtp, setForgotPinOtp] = useState("");
     const [resetToken, setResetToken] = useState("");
     const [resetPin, setResetPin] = useState("");
     const [confirmResetPin, setConfirmResetPin] = useState("");

     // Daily Limit useStates
     const [showDailyLimitForm, setShowDailyLimitForm] = useState(null);
     const [dailyLimitInput, setDailyLimitInput] = useState("");

     // Card Action PIN States
     const [pendingCardAction, setPendingCardAction] = useState(null);
     const [actionPin, setActionPin] = useState("");

     const formatExpiry = (month, year) => {
          if (!month || !year) return "--/--";

          return `${String(month).padStart(2, "0")}/${String(year).slice(-2)}`;
     };

     const getStatusStyle = (status) => {
          const styles = {
               APPROVED: "bg-blue-100 text-blue-700",
               ACTIVE: "bg-green-100 text-green-700",
               FROZEN: "bg-yellow-100 text-yellow-700",
               BLOCKED: "bg-red-100 text-red-700",
          };

          return styles[status] || "bg-gray-100 text-gray-700";
     };

     const handleCardAction = async (card, action) => {
          const cardId = card._id;

          // Freeze, Unfreeze and Close require Card PIN
          if (["freeze", "unfreeze", "close"].includes(action)) {

               if (action === "close") {
                    const confirmed = window.confirm(
                         "Are you sure you want to permanently close this card? This action cannot be undone."
                    );

                    if (!confirmed) return;
               }

               setActionPin("");
               setFeedback({
                    cardId: null,
                    type: "",
                    message: "",
               });

               setPendingCardAction({ card, action });
               return;
          }

          // Activate Card does not require PIN
          const endpoints = {
               activate: `/cards/activate/${cardId}`,
          };

          try {
               setProcessingCardId(cardId);

               const response = await axiosInstance.patch(endpoints[action]);

               setFeedback({
                    cardId,
                    type: "success",
                    message: response.data.message || "Card updated successfully.",
               });

               await onRefresh?.();

          } catch (error) {
               console.error("Card Action Error:", error);

               setFeedback({
                    cardId,
                    type: "error",
                    message:
                         error.response?.data?.message ||
                         "Unable to perform this action. Please try again.",
               });

          } finally {
               setProcessingCardId(null);
          }
     };

     const handleVerifyActionPin = async () => {
          if (!/^\d{4}$/.test(actionPin)) {
               setFeedback({
                    cardId: pendingCardAction?.card?._id,
                    type: "error",
                    message: "Please enter a valid 4-digit Card PIN.",
               });
               return;
          }

          if (!pendingCardAction) return;

          const { card, action } = pendingCardAction;
          const cardId = card._id;

          const endpoints = {
               freeze: `/cards/freeze/${cardId}`,
               unfreeze: `/cards/unfreeze/${cardId}`,
               close: `/cards/close/${cardId}`,
          };

          try {
               setProcessingCardId(cardId);

               const response = await axiosInstance.patch(
                    endpoints[action],
                    { pin: actionPin }
               );

               setFeedback({
                    cardId,
                    type: "success",
                    message: response.data.message || "Card updated successfully.",
               });

               setPendingCardAction(null);
               setActionPin("");

               await onRefresh?.();

          } catch (error) {
               console.error("Card Action PIN Error:", error);

               setFeedback({
                    cardId,
                    type: "error",
                    message:
                         error.response?.data?.message ||
                         "Unable to perform this action. Please try again.",
               });

          } finally {
               setProcessingCardId(null);
          }
     };

     const handleGeneratePin = async (card) => {
          if (!/^\d{4}$/.test(pin)) {
               setFeedback({
                    cardId: card._id,
                    type: "error",
                    message: "PIN must contain exactly 4 digits."
               });
               return;
          }

          if (pin !== confirmPin) {
               setFeedback({
                    cardId: card._id,
                    type: "error",
                    message: "PIN and confirm PIN do not match."
               });
               return;
          }

          try {
               setProcessingCardId(card._id);

               const response = await axiosInstance.patch(
                    `/cards/set-pin/${card._id}`,
                    {
                         pin,
                         confirmPin
                    }
               );

               setFeedback({
                    cardId: card._id,
                    type: "success",
                    message: response.data.message || "Card PIN generated successfully."
               });

               setPin("");
               setConfirmPin("");
               setShowPinForm(null);

               await onRefresh?.();

          } catch (error) {
               console.error("Generate Card PIN Error:", error);

               setFeedback({
                    cardId: card._id,
                    type: "error",
                    message:
                         error.response?.data?.message ||
                         "Unable to generate PIN. Please try again."
               });

          } finally {
               setProcessingCardId(null);
          }
     };

     const handleChangePin = async (card) => {
          if (!/^\d{4}$/.test(oldPin)) {
               setFeedback({
                    cardId: card._id,
                    type: "error",
                    message: "Old PIN must contain exactly 4 digits."
               });
               return;
          }

          if (!/^\d{4}$/.test(newPin)) {
               setFeedback({
                    cardId: card._id,
                    type: "error",
                    message: "New PIN must contain exactly 4 digits."
               });
               return;
          }

          if (newPin !== confirmNewPin) {
               setFeedback({
                    cardId: card._id,
                    type: "error",
                    message: "New PIN and confirm PIN do not match."
               });
               return;
          }

          if (oldPin === newPin) {
               setFeedback({
                    cardId: card._id,
                    type: "error",
                    message: "New PIN must be different from old PIN."
               });
               return;
          }

          try {
               setProcessingCardId(card._id);

               const response = await axiosInstance.patch(
                    `/cards/change-pin/${card._id}`,
                    {
                         oldPin,
                         newPin,
                         confirmPin: confirmNewPin
                    }
               );

               setFeedback({
                    cardId: card._id,
                    type: "success",
                    message: response.data.message || "Card PIN changed successfully."
               });

               setOldPin("");
               setNewPin("");
               setConfirmNewPin("");
               setShowChangePinForm(null);

          } catch (error) {
               console.error("Change Card PIN Error:", error);

               setFeedback({
                    cardId: card._id,
                    type: "error",
                    message:
                         error.response?.data?.message ||
                         "Unable to change PIN. Please try again."
               });

          } finally {
               setProcessingCardId(null);
          }
     };

     const handleForgotPin = async (card) => {
          try {
               setProcessingCardId(card._id);
               setForgotPinOtp("");
               setResetToken("");
               setResetPin("");
               setConfirmResetPin("");

               setFeedback({
                    cardId: null,
                    type: "",
                    message: ""
               });

               const response = await axiosInstance.post(
                    `/cards/forgot-pin/${card._id}`
               );

               setShowForgotPinForm(card._id);

               setFeedback({
                    cardId: card._id,
                    type: "success",
                    message: response.data.message || "OTP sent to your registered email."
               });

          } catch (error) {
               console.error("Forgot Card PIN Error:", error);

               setFeedback({
                    cardId: card._id,
                    type: "error",
                    message:
                         error.response?.data?.message ||
                         "Unable to send OTP. Please try again."
               });

          } finally {
               setProcessingCardId(null);
          }
     };

     const handleVerifyForgotPinOTP = async (card) => {
          if (!/^\d{6}$/.test(forgotPinOtp)) {
               setFeedback({
                    cardId: card._id,
                    type: "error",
                    message: "Please enter a valid 6-digit OTP."
               });
               return;
          }

          try {
               setProcessingCardId(card._id);

               const response = await axiosInstance.post(
                    `/cards/verify-pin-otp/${card._id}`,
                    { otp: forgotPinOtp }
               );

               setResetToken(response.data.resetToken);

               setFeedback({
                    cardId: card._id,
                    type: "success",
                    message: response.data.message || "OTP verified successfully. Set your new PIN."
               });

          } catch (error) {
               console.error("Verify Card PIN OTP Error:", error);

               setFeedback({
                    cardId: card._id,
                    type: "error",
                    message:
                         error.response?.data?.message ||
                         "OTP verification failed. Please try again."
               });

          } finally {
               setProcessingCardId(null);
          }
     };

     const handleResetForgotPin = async (card) => {
          if (!resetToken) {
               setFeedback({
                    cardId: card._id,
                    type: "error",
                    message: "Please verify your OTP first."
               });
               return;
          }

          if (!/^\d{4}$/.test(resetPin)) {
               setFeedback({
                    cardId: card._id,
                    type: "error",
                    message: "New PIN must contain exactly 4 digits."
               });
               return;
          }

          if (resetPin !== confirmResetPin) {
               setFeedback({
                    cardId: card._id,
                    type: "error",
                    message: "New PIN and confirm PIN do not match."
               });
               return;
          }

          try {
               setProcessingCardId(card._id);

               const response = await axiosInstance.patch(
                    `/cards/reset-pin/${card._id}`,
                    {
                         resetToken,
                         newPin: resetPin,
                         confirmPin: confirmResetPin
                    }
               );

               setFeedback({
                    cardId: card._id,
                    type: "success",
                    message: response.data.message || "Card PIN reset successfully."
               });

               setShowForgotPinForm(null);
               setForgotPinOtp("");
               setResetToken("");
               setResetPin("");
               setConfirmResetPin("");

          } catch (error) {
               console.error("Reset Card PIN Error:", error);

               setFeedback({
                    cardId: card._id,
                    type: "error",
                    message:
                         error.response?.data?.message ||
                         "Unable to reset PIN. Please try again."
               });

          } finally {
               setProcessingCardId(null);
          }
     };

     // Update Daily Limit Handler
     const handleUpdateDailyLimit = async (card) => {
          const dailyLimit = Number(dailyLimitInput);

          if (
               dailyLimitInput.trim() === "" ||
               !Number.isFinite(dailyLimit) ||
               dailyLimit < 0
          ) {
               setFeedback({
                    cardId: card._id,
                    type: "error",
                    message: "Please enter a valid daily limit (minimum ₹0)."
               });
               return;
          }

          try {
               setProcessingCardId(card._id);

               const response = await axiosInstance.patch(
                    `/cards/limit/${card._id}`,
                    { dailyLimit }
               );

               setFeedback({
                    cardId: card._id,
                    type: "success",
                    message: response.data.message || "Daily limit updated successfully."
               });

               setShowDailyLimitForm(null);
               setDailyLimitInput("");

               await onRefresh?.();

          } catch (error) {
               console.error("Update Daily Limit Error:", error);

               setFeedback({
                    cardId: card._id,
                    type: "error",
                    message:
                         error.response?.data?.message ||
                         "Unable to update daily limit. Please try again."
               });

          } finally {
               setProcessingCardId(null);
          }
     };

     const renderActions = (card) => {
          const status = card.status;

          if (status === "APPROVED") {
               return (
                    <button
                         onClick={() => handleCardAction(card, "activate")}
                         disabled={processingCardId === card._id}
                         className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-50 transition"
                    >
                         <i className="ri-check-double-line text-lg"></i>
                         Activate Card
                    </button>
               );
          }

          if (status === "ACTIVE") {
               return (
                    <>
                         <button
                              onClick={() => handleCardAction(card, "freeze")}
                              disabled={processingCardId === card._id}
                              className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-yellow-50 text-yellow-700 border border-yellow-200 hover:bg-yellow-100 disabled:opacity-50 transition"
                         >
                              <i className="ri-snowflake-line text-lg"></i>
                              Freeze Card
                         </button>

                         <button
                              onClick={() => handleCardAction(card, "close")}
                              disabled={processingCardId === card._id}
                              className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-red-50 text-red-600 border border-red-100 hover:bg-red-100 disabled:opacity-50 transition"
                         >
                              <i className="ri-close-circle-line text-lg"></i>
                              Close Card
                         </button>
                    </>
               );
          }

          if (status === "FROZEN") {
               return (
                    <>
                         <button
                              onClick={() => handleCardAction(card, "unfreeze")}
                              disabled={processingCardId === card._id}
                              className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-green-50 text-green-700 border border-green-200 hover:bg-green-100 disabled:opacity-50 transition"
                         >
                              <i className="ri-lock-unlock-line text-lg"></i>
                              Unfreeze Card
                         </button>

                         <button
                              onClick={() => handleCardAction(card, "close")}
                              disabled={processingCardId === card._id}
                              className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-red-50 text-red-600 border border-red-100 hover:bg-red-100 disabled:opacity-50 transition"
                         >
                              <i className="ri-close-circle-line text-lg"></i>
                              Close Card
                         </button>
                    </>
               );
          }

          if (status === "BLOCKED") {
               return (
                    <div className="p-4 rounded-xl bg-red-50 border border-red-100">
                         <p className="text-sm font-semibold text-red-700">
                              <i className="ri-shield-lock-line mr-2"></i>
                              This card has been blocked by the bank.
                         </p>
                         <p className="text-xs text-red-500 mt-1">
                              Please contact bank support for assistance.
                         </p>
                    </div>
               );
          }

          return null;
     };

     if (!cards.length) return null;

     return (
          <div className="flex flex-col gap-8">
               {/* Card Action PIN Modal */}
               {pendingCardAction && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">

                         <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6">

                              <div className="flex items-center justify-between mb-5">
                                   <div>
                                        <h3 className="text-xl font-bold text-gray-800">
                                             Verify Card PIN
                                        </h3>

                                        <p className="text-sm text-gray-500 mt-1">
                                             Enter your 4-digit PIN to{" "}
                                             {pendingCardAction.action} your card.
                                        </p>
                                   </div>

                                   <button
                                        type="button"
                                        onClick={() => {
                                             setPendingCardAction(null);
                                             setActionPin("");
                                        }}
                                        disabled={processingCardId === pendingCardAction.card._id}
                                        className="text-gray-400 hover:text-gray-700 text-xl"
                                   >
                                        <i className="ri-close-line"></i>
                                   </button>
                              </div>

                              <div className="mb-5">
                                   <label className="block text-sm font-semibold text-gray-600 mb-2">
                                        4-Digit Card PIN
                                   </label>

                                   <input
                                        type="password"
                                        inputMode="numeric"
                                        autoComplete="off"
                                        maxLength={4}
                                        autoFocus
                                        value={actionPin}
                                        onChange={(e) =>
                                             setActionPin(
                                                  e.target.value.replace(/\D/g, "").slice(0, 4)
                                             )
                                        }
                                        onKeyDown={(e) => {
                                             if (e.key === "Enter") {
                                                  handleVerifyActionPin();
                                             }
                                        }}
                                        placeholder="Enter Card PIN"
                                        className="w-full px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 text-center tracking-[0.5em] text-xl"
                                   />
                              </div>

                              {feedback.cardId === pendingCardAction.card._id &&
                                   feedback.type === "error" && (
                                        <div className="mb-4 p-3 rounded-xl bg-red-50 border border-red-100 text-sm text-red-600">
                                             <i className="ri-error-warning-line mr-2"></i>
                                             {feedback.message}
                                        </div>
                                   )}

                              <div className="flex gap-3">

                                   <button
                                        type="button"
                                        onClick={() => {
                                             setPendingCardAction(null);
                                             setActionPin("");
                                        }}
                                        disabled={processingCardId === pendingCardAction.card._id}
                                        className="flex-1 px-4 py-3 rounded-xl bg-gray-100 text-gray-600 font-semibold hover:bg-gray-200 disabled:opacity-50"
                                   >
                                        Cancel
                                   </button>

                                   <button
                                        type="button"
                                        onClick={handleVerifyActionPin}
                                        disabled={processingCardId === pendingCardAction.card._id}
                                        className="flex-1 px-4 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-50"
                                   >
                                        {processingCardId === pendingCardAction.card._id
                                             ? "Verifying..."
                                             : "Confirm"}
                                   </button>

                              </div>

                         </div>
                    </div>
               )}
               {cards.map((card) => {
                    console.log("CArd : ", card);
                    const isProcessing = processingCardId === card._id;

                    return (
                         <div
                              key={card._id}
                              className="grid grid-cols-1 xl:grid-cols-5 gap-6 items-start"
                         >
                              {/* Left: LedgerX Card */}
                              <div className="xl:col-span-3 min-w-0 flex flex-col gap-4">
                                   <div className="flex items-center justify-between">
                                        <h3 className="font-semibold text-gray-700">Card Preview</h3>

                                        <span
                                             className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusStyle(card.status)}`}
                                        >
                                             {card.status}
                                        </span>
                                   </div>

                                   {/* LedgerX Card Design */}
                                   <div className="relative w-full max-w-xl mx-auto overflow-hidden rounded-2xl shadow-xl aspect-[1.586/1] select-none bg-gradient-to-br from-[#10264a] via-[#174477] to-[#07172e] text-white p-5 sm:p-7">
                                        <div className="absolute -right-16 -top-20 w-64 h-64 rounded-full border border-white/10"></div>
                                        <div className="absolute -right-8 -top-12 w-48 h-48 rounded-full border border-white/10"></div>

                                        <div className="relative z-10 flex flex-col justify-between h-full">
                                             <div className="flex justify-between items-start">
                                                  <div>
                                                       <h2 className="text-xl sm:text-2xl font-bold tracking-wide">
                                                            LedgerX
                                                       </h2>
                                                       <p className="text-[9px] sm:text-xs tracking-[0.25em] text-blue-200 mt-1">
                                                            BANKING
                                                       </p>
                                                  </div>

                                                  <div className="text-right">
                                                       <p className="text-xs sm:text-sm font-semibold tracking-wider">
                                                            DEBIT
                                                       </p>
                                                       <i className="ri-wifi-line text-xl sm:text-2xl rotate-90 inline-block mt-1"></i>
                                                  </div>
                                             </div>

                                             <div>
                                                  {/* Card Chip */}
                                                  <div className="w-10 h-8 sm:w-12 sm:h-9 rounded-md bg-gradient-to-br from-yellow-200 to-yellow-500 border border-yellow-600/40 mb-3 flex items-center justify-center">
                                                       <div className="w-6 h-5 border border-yellow-700/50 rounded-sm"></div>
                                                  </div>

                                                  <p className="text-sm sm:text-lg font-semibold tracking-[0.18em]">
                                                       •••• •••• •••• {card.cardNumberLast4 || "----"}
                                                  </p>

                                                  <div className="flex justify-between items-end mt-4">
                                                       <div className="min-w-0">
                                                            <p className="text-[9px] sm:text-xs text-blue-200 uppercase">
                                                                 Card Holder
                                                            </p>
                                                            <p className="text-xs sm:text-base font-semibold tracking-wide uppercase truncate mt-1">
                                                                 {card.cardHolderName || "CARD HOLDER"}
                                                            </p>
                                                       </div>

                                                       <div className="text-right shrink-0 ml-2">
                                                            <p className="text-[9px] sm:text-xs text-blue-200">
                                                                 Expires
                                                            </p>
                                                            <p className="text-xs sm:text-sm font-semibold mt-1">
                                                                 {formatExpiry(card.expiryMonth, card.expiryYear)}
                                                            </p>
                                                       </div>
                                                  </div>
                                             </div>
                                        </div>
                                   </div>

                                   {/* Card Information */}
                                   <div className="grid grid-cols-2 gap-3">
                                        <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                                             <p className="text-xs text-gray-400">Card Type</p>
                                             <p className="text-sm font-semibold text-gray-700 mt-1">
                                                  {card.cardType || "DEBIT"}
                                             </p>
                                        </div>

                                        <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                                             <p className="text-xs text-gray-400">Card Number</p>
                                             <p className="text-sm font-semibold text-gray-700 mt-1">
                                                  **** {card.cardNumberLast4 || "----"}
                                             </p>
                                        </div>
                                   </div>
                              </div>


                              {/* Right: Card Management */}
                              <div className="xl:col-span-2 min-w-0 flex flex-col gap-4">
                                   <div>
                                        <h3 className="font-semibold text-gray-800">
                                             Manage Your Card
                                        </h3>
                                        <p className="text-sm text-gray-400 mt-1">
                                             Manage your LedgerX debit card securely.
                                        </p>
                                   </div>

                                   {/* Generate Card PIN */}
                                   {card.status === "ACTIVE" && !card.pinSetAt && (
                                        <div className="p-4 bg-white border border-gray-200 rounded-xl">
                                             <div className="flex items-center gap-2 mb-3">
                                                  <i className="ri-lock-password-line text-blue-600 text-xl"></i>
                                                  <h4 className="font-semibold text-gray-800">
                                                       Generate Card PIN
                                                  </h4>
                                             </div>

                                             {showPinForm !== card._id ? (
                                                  <button
                                                       onClick={() => setShowPinForm(card._id)}
                                                       className="w-full px-4 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
                                                  >
                                                       <i className="ri-key-2-line mr-2"></i>
                                                       Generate PIN
                                                  </button>
                                             ) : (
                                                  <div className="flex flex-col gap-3">
                                                       <div>
                                                            <label className="text-sm font-medium text-gray-600">
                                                                 Enter 4-Digit PIN
                                                            </label>
                                                            <input
                                                                 type="password"
                                                                 inputMode="numeric"
                                                                 maxLength={4}
                                                                 value={pin}
                                                                 onChange={(e) =>
                                                                      setPin(e.target.value.replace(/\D/g, "").slice(0, 4))
                                                                 }
                                                                 placeholder="Enter PIN"
                                                                 className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-blue-500"
                                                            />
                                                       </div>

                                                       <div>
                                                            <label className="text-sm font-medium text-gray-600">
                                                                 Confirm 4-Digit PIN
                                                            </label>
                                                            <input
                                                                 type="password"
                                                                 inputMode="numeric"
                                                                 maxLength={4}
                                                                 value={confirmPin}
                                                                 onChange={(e) =>
                                                                      setConfirmPin(e.target.value.replace(/\D/g, "").slice(0, 4))
                                                                 }
                                                                 placeholder="Confirm PIN"
                                                                 className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-blue-500"
                                                            />
                                                       </div>

                                                       <div className="flex gap-2">
                                                            <button
                                                                 onClick={() => handleGeneratePin(card)}
                                                                 disabled={isProcessing}
                                                                 className="flex-1 px-4 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-50 transition"
                                                            >
                                                                 {isProcessing ? "Generating..." : "Submit PIN"}
                                                            </button>

                                                            <button
                                                                 onClick={() => {
                                                                      setShowPinForm(null);
                                                                      setPin("");
                                                                      setConfirmPin("");
                                                                 }}
                                                                 className="px-4 py-3 rounded-xl bg-gray-100 text-gray-600 font-semibold hover:bg-gray-200 transition"
                                                            >
                                                                 Cancel
                                                            </button>
                                                       </div>
                                                  </div>
                                             )}
                                        </div>
                                   )}

                                   {/* Change Card PIN */}
                                   {card.status === "ACTIVE" && card.pinSetAt && (
                                        <div className="p-4 bg-white border border-gray-200 rounded-xl">
                                             <div className="flex items-center gap-2 mb-3">
                                                  <i className="ri-lock-password-line text-blue-600 text-xl"></i>
                                                  <h4 className="font-semibold text-gray-800">
                                                       Change Card PIN
                                                  </h4>
                                             </div>

                                             {showChangePinForm !== card._id ? (
                                                  <button
                                                       onClick={() => setShowChangePinForm(card._id)}
                                                       className="w-full px-4 py-3 rounded-xl bg-white text-blue-600 border border-blue-200 font-semibold hover:bg-blue-50 transition"
                                                  >
                                                       <i className="ri-key-2-line mr-2"></i>
                                                       Change PIN
                                                  </button>
                                             ) : (
                                                  <div className="flex flex-col gap-3">
                                                       {[
                                                            {
                                                                 label: "Old PIN",
                                                                 value: oldPin,
                                                                 setter: setOldPin,
                                                                 placeholder: "Enter old PIN"
                                                            },
                                                            {
                                                                 label: "New PIN",
                                                                 value: newPin,
                                                                 setter: setNewPin,
                                                                 placeholder: "Enter new PIN"
                                                            },
                                                            {
                                                                 label: "Confirm New PIN",
                                                                 value: confirmNewPin,
                                                                 setter: setConfirmNewPin,
                                                                 placeholder: "Confirm new PIN"
                                                            }
                                                       ].map((field) => (
                                                            <div key={field.label}>
                                                                 <label className="text-sm font-medium text-gray-600">
                                                                      {field.label}
                                                                 </label>

                                                                 <input
                                                                      type="password"
                                                                      inputMode="numeric"
                                                                      maxLength={4}
                                                                      value={field.value}
                                                                      onChange={(e) =>
                                                                           field.setter(
                                                                                e.target.value.replace(/\D/g, "").slice(0, 4)
                                                                           )
                                                                      }
                                                                      placeholder={field.placeholder}
                                                                      className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-blue-500"
                                                                 />
                                                            </div>
                                                       ))}

                                                       <div className="flex gap-2">
                                                            <button
                                                                 onClick={() => handleChangePin(card)}
                                                                 disabled={isProcessing}
                                                                 className="flex-1 px-4 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-50 transition"
                                                            >
                                                                 {isProcessing ? "Updating..." : "Update PIN"}
                                                            </button>

                                                            <button
                                                                 onClick={() => {
                                                                      setShowChangePinForm(null);
                                                                      setOldPin("");
                                                                      setNewPin("");
                                                                      setConfirmNewPin("");
                                                                 }}
                                                                 className="px-4 py-3 rounded-xl bg-gray-100 text-gray-600 font-semibold hover:bg-gray-200 transition"
                                                            >
                                                                 Cancel
                                                            </button>
                                                       </div>

                                                       {/* Change PIN Error Feedback */}
                                                       {feedback.cardId === card._id &&
                                                            feedback.type === "error" && (
                                                                 <div className="p-3 rounded-xl bg-red-50 border border-red-100 text-sm text-red-600">
                                                                      <i className="ri-error-warning-line mr-2"></i>
                                                                      {feedback.message}
                                                                 </div>
                                                            )}
                                                  </div>
                                             )}
                                        </div>
                                   )}



                                   {/* Forgot Card PIN */}
                                   {card.status === "ACTIVE" && card.pinSetAt && (
                                        <div className="p-4 bg-white border border-gray-200 rounded-xl">
                                             {showForgotPinForm !== card._id ? (
                                                  <button
                                                       type="button"
                                                       onClick={() => handleForgotPin(card)}
                                                       disabled={isProcessing}
                                                       className="w-full px-4 py-3 rounded-xl bg-orange-50 text-orange-600 border border-orange-200 font-semibold hover:bg-orange-100 disabled:opacity-50 transition"
                                                  >
                                                       <i className="ri-lock-unlock-line mr-2"></i>
                                                       Forgot PIN?
                                                  </button>
                                             ) : (
                                                  <div className="flex flex-col gap-3">
                                                       <div>
                                                            <h4 className="font-semibold text-gray-800">
                                                                 Reset Card PIN
                                                            </h4>
                                                            <p className="text-xs text-gray-500 mt-1">
                                                                 Verify the OTP sent to your registered email, then set a new 4-digit PIN.
                                                            </p>
                                                       </div>

                                                       {!resetToken ? (
                                                            <>
                                                                 <div>
                                                                      <label className="text-sm font-medium text-gray-600">
                                                                           6-Digit Email OTP
                                                                      </label>
                                                                      <input
                                                                           type="text"
                                                                           inputMode="numeric"
                                                                           autoComplete="one-time-code"
                                                                           maxLength={6}
                                                                           value={forgotPinOtp}
                                                                           onChange={(e) =>
                                                                                setForgotPinOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                                                                           }
                                                                           placeholder="Enter OTP"
                                                                           className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-orange-500"
                                                                      />
                                                                 </div>

                                                                 <button
                                                                      type="button"
                                                                      onClick={() => handleVerifyForgotPinOTP(card)}
                                                                      disabled={isProcessing}
                                                                      className="w-full px-4 py-3 rounded-xl bg-orange-500 text-white font-semibold hover:bg-orange-600 disabled:opacity-50 transition"
                                                                 >
                                                                      {isProcessing ? "Verifying..." : "Verify OTP"}
                                                                 </button>
                                                            </>
                                                       ) : (
                                                            <>
                                                                 <div>
                                                                      <label className="text-sm font-medium text-gray-600">
                                                                           New 4-Digit PIN
                                                                      </label>
                                                                      <input
                                                                           type="password"
                                                                           inputMode="numeric"
                                                                           maxLength={4}
                                                                           value={resetPin}
                                                                           onChange={(e) =>
                                                                                setResetPin(e.target.value.replace(/\D/g, "").slice(0, 4))
                                                                           }
                                                                           placeholder="Enter new PIN"
                                                                           className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-orange-500"
                                                                      />
                                                                 </div>

                                                                 <div>
                                                                      <label className="text-sm font-medium text-gray-600">
                                                                           Confirm New PIN
                                                                      </label>
                                                                      <input
                                                                           type="password"
                                                                           inputMode="numeric"
                                                                           maxLength={4}
                                                                           value={confirmResetPin}
                                                                           onChange={(e) =>
                                                                                setConfirmResetPin(e.target.value.replace(/\D/g, "").slice(0, 4))
                                                                           }
                                                                           placeholder="Confirm new PIN"
                                                                           className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-orange-500"
                                                                      />
                                                                 </div>

                                                                 <button
                                                                      type="button"
                                                                      onClick={() => handleResetForgotPin(card)}
                                                                      disabled={isProcessing}
                                                                      className="w-full px-4 py-3 rounded-xl bg-orange-500 text-white font-semibold hover:bg-orange-600 disabled:opacity-50 transition"
                                                                 >
                                                                      {isProcessing ? "Resetting..." : "Reset PIN"}
                                                                 </button>
                                                            </>
                                                       )}

                                                       {feedback.cardId === card._id && (
                                                            <div className={`p-3 rounded-xl border text-sm ${feedback.type === "success"
                                                                 ? "bg-green-50 border-green-100 text-green-700"
                                                                 : "bg-red-50 border-red-100 text-red-600"
                                                                 }`}>
                                                                 <i className={`mr-2 ${feedback.type === "success"
                                                                      ? "ri-checkbox-circle-line"
                                                                      : "ri-error-warning-line"
                                                                      }`}></i>
                                                                 {feedback.message}
                                                            </div>
                                                       )}

                                                       <button
                                                            type="button"
                                                            onClick={() => {
                                                                 setShowForgotPinForm(null);
                                                                 setForgotPinOtp("");
                                                                 setResetToken("");
                                                                 setResetPin("");
                                                                 setConfirmResetPin("");
                                                            }}
                                                            disabled={isProcessing}
                                                            className="px-4 py-2 rounded-xl bg-gray-100 text-gray-600 font-semibold hover:bg-gray-200 disabled:opacity-50 transition"
                                                       >
                                                            Cancel
                                                       </button>
                                                  </div>
                                             )}
                                        </div>
                                   )}

                                   {/* Daily Limit Management */}
                                   {card.status === "ACTIVE" && (
                                        <div className="p-4 bg-white border border-gray-200 rounded-xl">
                                             {showDailyLimitForm !== card._id ? (
                                                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                                       <div>
                                                            <p className="text-sm text-gray-500">
                                                                 Daily Transaction Limit
                                                            </p>

                                                            <p className="text-xl font-bold text-gray-800 mt-1">
                                                                 ₹{Number(card.settings?.dailyLimit ?? 25000).toLocaleString("en-IN")}
                                                            </p>
                                                       </div>

                                                       <button
                                                            type="button"
                                                            onClick={() => {
                                                                 setDailyLimitInput(
                                                                      String(card.settings?.dailyLimit ?? 25000)
                                                                 );
                                                                 setShowDailyLimitForm(card._id);
                                                                 setFeedback({
                                                                      cardId: null,
                                                                      type: "",
                                                                      message: ""
                                                                 });
                                                            }}
                                                            disabled={isProcessing}
                                                            className="px-4 py-2 rounded-xl bg-blue-50 text-blue-600 border border-blue-100 font-semibold hover:bg-blue-100 disabled:opacity-50 transition"
                                                       >
                                                            <i className="ri-edit-line mr-2"></i>
                                                            Change Limit
                                                       </button>
                                                  </div>
                                             ) : (
                                                  <div className="flex flex-col gap-3">
                                                       <div>
                                                            <h4 className="font-semibold text-gray-800">
                                                                 Update Daily Limit
                                                            </h4>

                                                            <p className="text-xs text-gray-500 mt-1">
                                                                 Enter your new daily transaction limit.
                                                            </p>
                                                       </div>

                                                       <div>
                                                            <label className="text-sm font-medium text-gray-600">
                                                                 Daily Limit (₹)
                                                            </label>

                                                            <input
                                                                 type="number"
                                                                 min="0"
                                                                 value={dailyLimitInput}
                                                                 onChange={(e) => setDailyLimitInput(e.target.value)}
                                                                 placeholder="Enter daily limit"
                                                                 className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-xl outline-none focus:border-blue-500"
                                                            />
                                                       </div>

                                                       <div className="flex gap-2">
                                                            <button
                                                                 type="button"
                                                                 onClick={() => handleUpdateDailyLimit(card)}
                                                                 disabled={isProcessing}
                                                                 className="flex-1 px-4 py-3 rounded-xl bg-blue-600 text-white font-semibold hover:bg-blue-700 disabled:opacity-50 transition"
                                                            >
                                                                 {isProcessing ? "Updating..." : "Update Limit"}
                                                            </button>

                                                            <button
                                                                 type="button"
                                                                 onClick={() => {
                                                                      setShowDailyLimitForm(null);
                                                                      setDailyLimitInput("");
                                                                 }}
                                                                 disabled={isProcessing}
                                                                 className="px-4 py-3 rounded-xl bg-gray-100 text-gray-600 font-semibold hover:bg-gray-200 disabled:opacity-50 transition"
                                                            >
                                                                 Cancel
                                                            </button>
                                                       </div>
                                                  </div>
                                             )}

                                             {feedback.cardId === card._id && (
                                                  <div className={`mt-3 p-3 rounded-xl border text-sm ${feedback.type === "success"
                                                       ? "bg-green-50 border-green-100 text-green-700"
                                                       : "bg-red-50 border-red-100 text-red-600"
                                                       }`}>
                                                       {feedback.message}
                                                  </div>
                                             )}
                                        </div>
                                   )}

                                   {isProcessing ? (
                                        <div className="p-4 text-center text-sm text-blue-600 bg-blue-50 rounded-xl">
                                             Processing your request...
                                        </div>
                                   ) : (
                                        <div className="flex flex-col gap-3">
                                             {renderActions(card)}
                                        </div>
                                   )}

                                   {/* Action Feedback */}
                                   {feedback.cardId === card._id &&
                                        showForgotPinForm !== card._id &&
                                        !(showChangePinForm === card._id && feedback.type === "error") && (
                                             <div
                                                  className={`p-3 rounded-xl text-sm ${feedback.type === "success"
                                                       ? "bg-green-50 text-green-700"
                                                       : "bg-red-50 text-red-600"
                                                       }`}
                                             >
                                                  {feedback.message}
                                             </div>
                                        )}

                                   {/* Security Information */}
                                   <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-100 rounded-xl">
                                        <i className="ri-shield-check-line text-blue-600 text-xl"></i>

                                        <div>
                                             <h4 className="text-sm font-semibold text-blue-800">
                                                  Your Card, Your Control
                                             </h4>

                                             <p className="text-xs text-blue-600 mt-1 leading-relaxed">
                                                  Manage your card securely with LedgerX Banking. Never share
                                                  your confidential card details.
                                             </p>
                                        </div>
                                   </div>
                              </div>

                         </div>
                    );
               })}
          </div>
     );
};

export default LedgerXCard;
