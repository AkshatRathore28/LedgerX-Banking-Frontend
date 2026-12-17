
import React, { useRef, useState } from "react";
import {
     downloadReceiptImage,
     downloadReceiptPDF,
} from "../../utils/receiptUtils";

const PaymentSuccess = ({ transaction, onDone }) => {
     const receiptRef = useRef(null);
     const [downloading, setDownloading] = useState("");

     const handleDownload = async (type) => {
          try {
               setDownloading(type);

               if (type === "image") {
                    await downloadReceiptImage(receiptRef.current);
               } else {
                    await downloadReceiptPDF(receiptRef.current);
               }
          } catch (error) {
               console.error("Receipt download error:", error);
               console.error("Error message:", error?.message);
               console.error("Error stack:", error?.stack);

               alert(`Download failed: ${error?.message || "Unknown error"}`);
          }
          finally {
               setDownloading("");
          }
     };

     return (
          <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4">

               <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-xl">

                    {/* Receipt area */}
                    <div
                         ref={receiptRef}
                         className="bg-white p-5"
                    >
                         <div className="flex flex-col items-center text-center">

                              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-4xl animate-bounce">
                                   ✓
                              </div>

                              <h2 className="text-2xl font-bold text-green-600 mt-4">
                                   Payment Successful!
                              </h2>

                              <h1 className="text-3xl font-bold mt-3">
                                   ₹{Number(transaction?.amount || 0).toLocaleString("en-IN")}
                              </h1>

                              <p className="text-gray-500 text-sm mt-2">
                                   Your transaction was completed successfully.
                              </p>
                         </div>

                         <hr className="my-5" />

                         <h3 className="font-bold mb-4">
                              Transaction Details
                         </h3>

                         <div className="space-y-3 text-sm">

                              <div className="flex justify-between gap-3">
                                   <span className="text-gray-500">Transaction ID</span>
                                   <span className="font-medium break-all text-right">
                                        {transaction?._id || "N/A"}
                                   </span>
                              </div>

                              <div className="flex justify-between">
                                   <span className="text-gray-500">Amount</span>
                                   <span className="font-semibold">
                                        ₹{Number(transaction?.amount || 0).toLocaleString("en-IN")}
                                   </span>
                              </div>

                              <div className="flex justify-between">
                                   <span className="text-gray-500">Status</span>
                                   <span className="text-green-600 font-semibold">
                                        Completed
                                   </span>
                              </div>

                              <div className="flex justify-between">
                                   <span className="text-gray-500">Date</span>
                                   <span>
                                        {transaction?.createdAt
                                             ? new Date(transaction.createdAt).toLocaleString("en-IN")
                                             : new Date().toLocaleString("en-IN")}
                                   </span>
                              </div>

                         </div>

                         <p className="text-center text-xs text-gray-400 mt-6">
                              Thank you for banking with LedgerX.
                         </p>
                    </div>

                    {/* Download buttons */}
                    <div className="grid grid-cols-2 gap-3 mt-4">

                         <button
                              onClick={() => handleDownload("image")}
                              disabled={!!downloading}
                              className="bg-blue-600 text-white rounded-lg py-3 text-sm font-semibold disabled:opacity-50"
                         >
                              {downloading === "image" ? "Saving..." : "Save Screenshot"}
                         </button>

                         <button
                              onClick={() => handleDownload("pdf")}
                              disabled={!!downloading}
                              className="bg-green-600 text-white rounded-lg py-3 text-sm font-semibold disabled:opacity-50"
                         >
                              {downloading === "pdf" ? "Generating..." : "Download PDF"}
                         </button>

                    </div>

                    <button
                         onClick={onDone}
                         className="w-full mt-3 border border-gray-300 rounded-lg py-3 font-semibold hover:bg-gray-50"
                    >
                         Done
                    </button>

               </div>
          </div>
     );
};

export default PaymentSuccess;
