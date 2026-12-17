import React, { useEffect, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CheckCircle2, LoaderCircle, XCircle, MailCheck } from "lucide-react";
import AxiosInstance from "../../api/AxioxInstance";

const VerifyContactChange = () => {
     const [searchParams] = useSearchParams();
     const token = searchParams.get("token");

     const [status, setStatus] = useState("loading");
     const [message, setMessage] = useState("Verifying your new email address...");
     const requestStarted = useRef(false);

     useEffect(() => {
          if (!token) {
               setStatus("error");
               setMessage("Verification token is missing. Please open the complete link sent to your new email address.");
               return;
          }

          // Prevent duplicate verification calls during React StrictMode development effects.
          if (requestStarted.current) return;
          requestStarted.current = true;

          const verifyEmail = async () => {
               try {
                    const response = await AxiosInstance.get(
                         `/users/verify-contact-change?token=${encodeURIComponent(token)}`
                    );

                    setStatus("success");
                    setMessage(
                         response.data?.message ||
                         "Your email address has been verified and updated successfully."
                    );
               } catch (error) {
                    console.error("Email verification error:", error);
                    setStatus("error");
                    setMessage(
                         error.response?.data?.message ||
                         "Email verification failed. The link may be invalid or expired."
                    );
               }
          };

          verifyEmail();
     }, [token]);

     return (
          <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-10">
               <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-7 text-center shadow-sm sm:p-10">
                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50">
                         {status === "loading" && <LoaderCircle size={32} className="animate-spin text-blue-600" />}
                         {status === "success" && <CheckCircle2 size={34} className="text-green-600" />}
                         {status === "error" && <XCircle size={34} className="text-red-600" />}
                    </div>

                    <div className="mb-3 flex items-center justify-center gap-2 text-sm font-semibold text-slate-500">
                         <MailCheck size={17} /> LedgerX Banking
                    </div>

                    <h1 className="text-2xl font-bold text-slate-800">
                         {status === "loading"
                              ? "Verifying Email Address"
                              : status === "success"
                                   ? "Email Verified Successfully"
                                   : "Email Verification Failed"}
                    </h1>

                    <p className={`mt-4 text-sm leading-6 ${status === "error" ? "text-red-700" : "text-slate-600"}`}>
                         {message}
                    </p>

                    {status === "success" && (
                         <p className="mt-3 text-sm text-slate-500">
                              Your new email address is now active. Your Profile page will show the updated email after it refreshes your account information.
                         </p>
                    )}

                    {status !== "loading" && (
                         <Link
                              to="/setting&profile"
                              className="mt-7 inline-flex w-full items-center justify-center rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                         >
                              Go to Profile
                         </Link>
                    )}
               </div>
          </div>
     );
};

export default VerifyContactChange;
