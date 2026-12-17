
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import AxioxInstance from "../../api/AxioxInstance";

const ResetPassword = () => {
     const navigate = useNavigate();
     const location = useLocation();

     const [email, setEmail] = useState(location.state?.email || "");
     const [otp, setOtp] = useState("");
     const [newPassword, setNewPassword] = useState("");
     const [confirmPassword, setConfirmPassword] = useState("");

     const [loading, setLoading] = useState(false);
     const [resendLoading, setResendLoading] = useState(false);
     const [resendCooldown, setResendCooldown] = useState(
          location.state?.otpSent ? 120 : 0
     );

     const [error, setError] = useState("");
     const [success, setSuccess] = useState("");

     // =====================================================
     // RESEND OTP COUNTDOWN
     // =====================================================

     useEffect(() => {
          if (resendCooldown <= 0) return;

          const timer = setTimeout(() => {
               setResendCooldown((previous) => previous - 1);
          }, 1000);

          return () => clearTimeout(timer);
     }, [resendCooldown]);

     // =====================================================
     // RESET PASSWORD
     // =====================================================

     const handleResetPassword = async (e) => {
          e.preventDefault();

          setError("");
          setSuccess("");

          if (!email.trim()) {
               setError("Please enter your registered email address.");
               return;
          }

          if (!/^\d{6}$/.test(otp)) {
               setError("Please enter a valid 6-digit OTP.");
               return;
          }

          if (newPassword.length < 8) {
               setError("Password must contain at least 8 characters.");
               return;
          }

          if (newPassword !== confirmPassword) {
               setError("Passwords do not match.");
               return;
          }

          try {
               setLoading(true);

               const response = await AxioxInstance.post(
                    "/auth/reset-password",
                    {
                         email: email.trim(),
                         otp,
                         newPassword,
                         confirmPassword,
                    }
               );

               setSuccess(
                    response.data?.message ||
                    "Your password has been reset successfully."
               );

               setOtp("");
               setNewPassword("");
               setConfirmPassword("");

          } catch (error) {
               setError(
                    error.response?.data?.message ||
                    "Unable to reset password. Please try again."
               );
          } finally {
               setLoading(false);
          }
     };

     // =====================================================
     // RESEND OTP
     // =====================================================

     const handleResendOtp = async () => {
          setError("");
          setSuccess("");

          if (!email.trim()) {
               setError("Please enter your registered email address.");
               return;
          }

          try {
               setResendLoading(true);

               const response = await AxioxInstance.post(
                    "/auth/forgot-password",
                    {
                         email: email.trim(),
                    }
               );

               setResendCooldown(120);

               setSuccess(
                    response.data?.message ||
                    "A new OTP has been sent to your email address."
               );

               setOtp("");

          } catch (error) {
               const remainingSeconds =
                    error.response?.data?.remainingSeconds;

               if (remainingSeconds) {
                    setResendCooldown(remainingSeconds);
               }

               setError(
                    error.response?.data?.message ||
                    "Unable to resend OTP. Please try again."
               );
          } finally {
               setResendLoading(false);
          }
     };

     return (
          <div className="min-h-screen bg-[#f4f7fc] flex items-center justify-center p-4">
               <div className="w-full max-w-md bg-white rounded-2xl shadow-[0_15px_50px_rgba(0,0,0,0.08)] p-6 sm:p-9">

                    {/* HEADER */}

                    <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center text-2xl mb-6">
                         <i className="ri-lock-password-line"></i>
                    </div>

                    <div className="mb-7">
                         <h1 className="text-2xl sm:text-3xl font-bold text-[#102752]">
                              Reset Password
                         </h1>

                         <p className="text-sm text-gray-500 mt-2 leading-relaxed">
                              Verify your email using the OTP and create a
                              new password for your LedgerX Banking account.
                         </p>
                    </div>

                    {/* RESET PASSWORD FORM */}

                    <form
                         onSubmit={handleResetPassword}
                         className="space-y-5"
                    >

                         {/* EMAIL */}

                         <div>
                              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                                   Email Address
                              </label>

                              <input
                                   type="email"
                                   value={email}
                                   onChange={(e) => setEmail(e.target.value)}
                                   placeholder="Enter registered email"
                                   autoComplete="email"
                                   required
                                   disabled={loading || !!success}
                                   className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-[#f9fbff] text-sm outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 disabled:opacity-70"
                              />
                         </div>

                         {/* OTP */}

                         <div>
                              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                                   6-Digit OTP
                              </label>

                              <input
                                   type="text"
                                   inputMode="numeric"
                                   value={otp}
                                   onChange={(e) =>
                                        setOtp(
                                             e.target.value
                                                  .replace(/\D/g, "")
                                                  .slice(0, 6)
                                        )
                                   }
                                   placeholder="Enter 6-digit OTP"
                                   autoComplete="one-time-code"
                                   maxLength={6}
                                   required
                                   disabled={loading || !!success}
                                   className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-[#f9fbff] text-sm tracking-[5px] font-semibold outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 disabled:opacity-70"
                              />

                              <div className="flex items-center justify-between mt-2">
                                   <p className="text-xs text-gray-400">
                                        OTP is valid for 5 minutes.
                                   </p>

                                   <button
                                        type="button"
                                        onClick={handleResendOtp}
                                        disabled={
                                             resendCooldown > 0 ||
                                             resendLoading ||
                                             loading ||
                                             !!success
                                        }
                                        className="text-xs font-semibold text-blue-600 hover:text-blue-700 disabled:text-gray-400 disabled:cursor-not-allowed"
                                   >
                                        {resendLoading
                                             ? "Sending..."
                                             : resendCooldown > 0
                                                  ? `Resend in ${Math.floor(resendCooldown / 60)
                                                       .toString()
                                                       .padStart(2, "0")}:${(resendCooldown % 60)
                                                            .toString()
                                                            .padStart(2, "0")}`
                                                  : "Resend OTP"}
                                   </button>
                              </div>
                         </div>

                         {/* NEW PASSWORD */}

                         <div>
                              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                                   New Password
                              </label>

                              <input
                                   type="password"
                                   value={newPassword}
                                   onChange={(e) => setNewPassword(e.target.value)}
                                   placeholder="Enter new password"
                                   autoComplete="new-password"
                                   minLength={8}
                                   required
                                   disabled={loading || !!success}
                                   className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-[#f9fbff] text-sm outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 disabled:opacity-70"
                              />
                         </div>

                         {/* CONFIRM PASSWORD */}

                         <div>
                              <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                                   Confirm New Password
                              </label>

                              <input
                                   type="password"
                                   value={confirmPassword}
                                   onChange={(e) => setConfirmPassword(e.target.value)}
                                   placeholder="Confirm new password"
                                   autoComplete="new-password"
                                   minLength={8}
                                   required
                                   disabled={loading || !!success}
                                   className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-[#f9fbff] text-sm outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50 disabled:opacity-70"
                              />
                         </div>

                         {/* ERROR MESSAGE */}

                         {error && (
                              <div className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg p-3">
                                   <i className="ri-error-warning-line mr-1"></i>
                                   {error}
                              </div>
                         )}

                         {/* SUCCESS MESSAGE */}

                         {success && (
                              <div className="text-sm text-green-700 bg-green-50 border border-green-100 rounded-lg p-3">
                                   <i className="ri-checkbox-circle-line mr-1"></i>
                                   {success}
                              </div>
                         )}

                         {/* SUBMIT BUTTON */}

                         <button
                              type="submit"
                              disabled={loading || !!success}
                              className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold shadow-lg shadow-blue-200 transition"
                         >
                              {loading
                                   ? "Resetting Password..."
                                   : "Reset Password"}
                         </button>

                         {/* LOGIN BUTTON */}

                         {success && (
                              <button
                                   type="button"
                                   onClick={() => navigate("/login")}
                                   className="w-full text-sm font-semibold text-blue-600 hover:text-blue-700"
                              >
                                   Continue to Login
                              </button>
                         )}

                    </form>

                    {/* SECURITY FOOTER */}

                    <div className="flex items-center justify-center gap-2 text-xs text-gray-400 mt-7">
                         <i className="ri-shield-check-line text-emerald-500 text-base"></i>
                         Your password is securely encrypted.
                    </div>

               </div>
          </div>
     );
};

export default ResetPassword;
