
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AxioxInstance from "../../api/AxioxInstance";

const ForgotPassword = () => {
     const navigate = useNavigate();

     const [email, setEmail] = useState("");
     const [loading, setLoading] = useState(false);
     const [error, setError] = useState("");
     const [success, setSuccess] = useState("");

     const handleForgotPassword = async (e) => {
          e.preventDefault();

          try {
               setLoading(true);
               setError("");
               setSuccess("");

               const normalizedEmail = email.trim().toLowerCase();

               await AxioxInstance.post("/auth/forgot-password", {
                    email: normalizedEmail,
               });

               setSuccess(
                    "If an account exists with this email, a password reset OTP has been sent. Please check your inbox."
               );

               // Navigate to OTP verification page
               navigate("/reset-password", {
                    state: {
                         email: normalizedEmail,
                         otpSent: true,
                    },
               });

          } catch (error) {
               setError(
                    error.response?.data?.message ||
                    "Unable to process your request. Please try again."
               );
          } finally {
               setLoading(false);
          }
     };

     return (
          <div className="min-h-screen bg-[#f4f7fc] flex items-center justify-center p-4">

               <div className="w-full max-w-md bg-white rounded-2xl shadow-[0_15px_50px_rgba(0,0,0,0.08)] p-6 sm:p-9">

                    {/* Icon */}
                    <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-2xl mb-6">
                         <i className="ri-lock-password-line"></i>
                    </div>

                    {/* Heading */}
                    <div className="mb-7">
                         <h1 className="text-2xl sm:text-3xl font-bold text-[#102752]">
                              Forgot Password?
                         </h1>

                         <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                              Don't worry! Enter your registered email address
                              and we'll send you a 6-digit OTP to reset your password.
                         </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={handleForgotPassword} className="space-y-5">

                         <div>
                              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                                   Registered Email Address
                              </label>

                              <div className="relative">
                                   <i className="ri-mail-line absolute left-4 top-1/2 -translate-y-1/2 text-xl text-gray-400"></i>

                                   <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Enter your email address"
                                        autoComplete="email"
                                        required
                                        disabled={loading}
                                        className="w-full h-12 pl-12 pr-4 rounded-xl border border-gray-200 bg-[#f9fbff] text-sm outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 disabled:opacity-70"
                                   />
                              </div>
                         </div>

                         {/* Error */}
                         {error && (
                              <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg p-3">
                                   <i className="ri-error-warning-line mr-1"></i>
                                   {error}
                              </div>
                         )}

                         {/* Success */}
                         {success && (
                              <div className="text-sm text-green-700 bg-green-50 border border-green-100 rounded-lg p-3 leading-relaxed">
                                   <i className="ri-checkbox-circle-line mr-1"></i>
                                   {success}
                              </div>
                         )}

                         {/* Submit */}
                         <button
                              type="submit"
                              disabled={loading}
                              className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-base font-semibold shadow-lg shadow-blue-200 transition flex items-center justify-center gap-2"
                         >
                              {loading ? "Sending OTP..." : "Send OTP"}

                              {!loading && <i className="ri-arrow-right-line"></i>}
                         </button>

                    </form>

                    {/* Back to Login */}
                    <button
                         type="button"
                         onClick={() => navigate("/login")}
                         className="w-full mt-6 text-sm font-semibold text-blue-600 hover:text-blue-700 flex items-center justify-center gap-2"
                    >
                         <i className="ri-arrow-left-line"></i>
                         Back to Login
                    </button>

                    {/* Footer */}
                    <div className="flex items-center justify-center gap-2 text-xs text-gray-400 mt-7">
                         <i className="ri-shield-check-line text-emerald-500 text-base"></i>
                         Your information is protected with secure encryption.
                    </div>

               </div>
          </div>
     );
};

export default ForgotPassword;
