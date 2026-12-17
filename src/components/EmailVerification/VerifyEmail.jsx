
import React, { useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import LoginPageImg from "../../assets/LoginAssets/LoginPageImg.png";
import "remixicon/fonts/remixicon.css";
import AxioxInstance from "../../api/AxioxInstance";

const VerifyEmail = () => {
     const [searchParams] = useSearchParams();
     const location = useLocation();
     const navigate = useNavigate();

     // Get verification token from URL
     const verificationToken = searchParams.get("verificationToken");

     // Get registered email
     const email =
          location.state?.email || searchParams.get("email") || "";

     const [loading, setLoading] = useState(false);
     const [error, setError] = useState("");
     const [success, setSuccess] = useState(false);

     const handleVerifyEmail = async () => {
          try {
               const response = await AxioxInstance.post(
                    `/auth/verify-email?verificationToken=${encodeURIComponent(
                         verificationToken
                    )}`
               );

               console.log("Verification Response:", response.data);

               navigate("/login");

          } catch (error) {
               console.log(error);

               setError(
                    error.response?.data?.message ||
                    "Email verification failed. Please try again."
               );
          }
     };
     return (
          <div className="h-dvh w-full overflow-hidden bg-[#f4f7fc] flex items-center justify-center p-3 sm:p-5">

               {/* Main Card */}
               <div className="w-full max-w-[1150px] h-full max-h-[760px] bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.08)] flex flex-col lg:flex-row">

                    {/* LEFT IMAGE */}
                    <div className="relative w-full h-[125px] sm:h-[180px] lg:h-full lg:w-[46%] shrink-0 overflow-hidden">

                         <img
                              src={LoginPageImg}
                              alt="LedgerX Bank"
                              className="absolute inset-0 w-full h-full object-cover object-center"
                         />

                         <div className="absolute inset-0 bg-gradient-to-t from-[#081d42]/90 via-[#102752]/20 to-transparent" />

                    </div>

                    {/* RIGHT SECTION */}
                    <div className="flex-1 min-h-0 w-full lg:w-[54%] flex items-center justify-center px-5 py-6 sm:px-10 lg:px-12 xl:px-16">

                         <div className="w-full max-w-[440px] text-center">

                              {/* Icon */}
                              <div className="flex justify-center mb-6">
                                   <div className="h-20 w-20 rounded-full bg-blue-50 flex items-center justify-center">
                                        <i className="ri-mail-check-line text-5xl text-blue-600"></i>
                                   </div>
                              </div>

                              {/* Heading */}
                              <div className="mb-7">

                                   <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold mb-3">
                                        <i className="ri-shield-check-line"></i>
                                        Email Verification
                                   </div>

                                   <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102752] tracking-tight">
                                        Verify Your Email
                                   </h1>

                                   <p className="text-gray-500 mt-3 text-sm leading-relaxed">
                                        Thank you for registering with LedgerX Bank.
                                        Please verify your email address to activate
                                        your account.
                                   </p>

                              </div>

                              {/* Email */}
                              <div className="bg-[#f9fbff] border border-gray-200 rounded-xl p-4 mb-5">

                                   <i className="ri-mail-line text-2xl text-blue-600"></i>

                                   <p className="text-xs text-gray-400 mt-2">
                                        Registered Email Address
                                   </p>

                                   <p className="text-sm sm:text-base font-semibold text-[#102752] mt-1 break-all">
                                        {email || "Email address unavailable"}
                                   </p>

                              </div>

                              {/* Error */}
                              {error && (
                                   <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg p-3 mb-4">
                                        {error}
                                   </p>
                              )}

                              {/* Success */}
                              {success && (
                                   <div className="text-sm text-green-700 bg-green-50 border border-green-100 rounded-lg p-3 mb-4">
                                        <i className="ri-checkbox-circle-line mr-1"></i>
                                        Email verified successfully!
                                   </div>
                              )}

                              {/* Verify Button */}
                              {!success ? (
                                   <button
                                        type="button"
                                        onClick={handleVerifyEmail}
                                        disabled={loading || !verificationToken || !email}
                                        className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white text-base font-semibold shadow-lg shadow-blue-200 transition flex items-center justify-center gap-2"
                                   >
                                        {loading ? "Verifying..." : "Verify Email"}

                                        {!loading && (
                                             <i className="ri-arrow-right-line"></i>
                                        )}
                                   </button>
                              ) : (
                                   <button
                                        type="button"
                                        onClick={() => navigate("/login")}
                                        className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-base font-semibold shadow-lg shadow-blue-200 transition"
                                   >
                                        Continue to Login
                                        <i className="ri-arrow-right-line ml-2"></i>
                                   </button>
                              )}

                              {!verificationToken && (
                                   <p className="text-sm text-red-500 mt-3">
                                        Verification token is missing from URL.
                                   </p>
                              )}

                              {/* Footer */}
                              <div className="flex items-center justify-center gap-2 text-[10px] sm:text-xs text-gray-400 mt-6">
                                   <i className="ri-shield-check-line text-emerald-500 text-base"></i>
                                   Your information is protected with secure encryption.
                              </div>

                         </div>
                    </div>
               </div>
          </div>
     );
};

export default VerifyEmail;
