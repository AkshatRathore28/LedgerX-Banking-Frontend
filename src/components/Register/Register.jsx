import React, { useState } from "react";
import LoginPageImg from "../../assets/LoginAssets/LoginPageImg.png";
import "remixicon/fonts/remixicon.css";
import { useNavigate } from "react-router-dom";
import AxioxInstance from "../../api/AxioxInstance";

const Register = () => {
     const [showPassword, setShowPassword] = useState(false);
     const [showConfirmPassword, setShowConfirmPassword] = useState(false);
     // const navigate = useNavigate();
     const navigate = useNavigate();

     const [formData, setFormData] = useState({
          fullName: "",
          email: "",
          mobile: "",
          dob: "",
          password: "",
          confirmPassword: "",
          terms: false,
     });

     const [error, setError] = useState("");

     const handleChange = (e) => {
          const { name, value, type, checked } = e.target;

          setFormData((prev) => ({
               ...prev,
               [name]: type === "checkbox" ? checked : value,
          }));
     };

     const handleSubmit = async (e) => {
          e.preventDefault();
          setError("");
          console.log("Form Data : ", formData);
          if (formData.password !== formData.confirmPassword) {
               setError("Passwords do not match. Please try again.");
               return;
          }

          if (!formData.terms) {
               setError("Please accept the Terms & Conditions.");
               return;
          }

          try {
               console.log("Registration Data:", formData);
               // Yahan baad mein backend registration API integrate karenge.
               const response = await AxioxInstance.post("/auth/register", {
                    email: formData.email,
                    mobile: formData.mobile,
                    name: formData.fullName,
                    password: formData.password,
               });

               console.log("Register Response : ", response);
               navigate(
                    `/verify-email?verificationToken=${encodeURIComponent(
                         response.data.verificationToken
                    )}`,
                    {
                         state: {
                              email: formData.email,
                         },
                    }
               );;
          } catch (error) {
               console.log(error);
               setError(
                    error.response?.data?.message || "Something went wrong. Please try again."
               )
          }
     };

     const inputClass =
          "w-full h-11 sm:h-12 pl-11 pr-4 rounded-xl border border-gray-200 bg-[#f9fbff] text-sm text-slate-700 outline-none transition focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-50";

     const iconClass =
          "absolute left-3.5 top-1/2 -translate-y-1/2 text-lg text-gray-400";

     return (
          <div className="h-dvh w-full overflow-hidden bg-[#f4f7fc] flex items-center justify-center p-3 sm:p-5">
               {/* Main Register Card - same layout as Login */}
               <div className="w-full max-w-[1150px] h-full max-h-[760px] min-h-0 bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_15px_50px_rgba(0,0,0,0.08)] flex flex-col lg:flex-row">
                    {/* LEFT IMAGE */}
                    <div className="relative w-full h-[105px] sm:h-[145px] lg:h-full lg:w-[46%] shrink-0 overflow-hidden">
                         <img
                              src={LoginPageImg}
                              alt="LedgerX Bank"
                              className="absolute inset-0 w-full h-full object-fit object-center"
                         />

                         <div className="absolute inset-0 bg-gradient-to-t from-[#081d42]/90 via-[#102752]/20 to-transparent" />


                    </div>

                    {/* RIGHT REGISTER SECTION */}
                    <div className="flex-1 min-h-0 w-full lg:w-[54%] overflow-y-auto scrollbar-none flex items-center justify-center px-5 py-5 sm:px-8 sm:py-6 lg:px-10 xl:px-12">
                         <div className="w-full max-w-[460px]">
                              {/* Heading */}
                              <div className="mb-4 sm:mb-5">
                                   <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-xs font-semibold mb-2.5">
                                        <i className="ri-shield-check-line" />
                                        Secure Banking Registration
                                   </div>

                                   <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#102752] tracking-tight">
                                        Create Account
                                   </h1>

                                   <p className="text-gray-500 mt-1.5 text-sm">
                                        Join LedgerX and experience secure, smarter banking.
                                   </p>
                              </div>

                              {/* Registration Form */}
                              <form onSubmit={handleSubmit} className="space-y-3">
                                   {/* Full Name + Email */}
                                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        <div>
                                             <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                                                  Full Name
                                             </label>
                                             <div className="relative group">
                                                  <i className={`ri-user-line ${iconClass} group-focus-within:text-blue-600`} />
                                                  <input
                                                       type="text"
                                                       name="fullName"
                                                       value={formData.fullName}
                                                       onChange={handleChange}
                                                       autoComplete="name"
                                                       required
                                                       placeholder="Enter your name"
                                                       className={inputClass}
                                                  />
                                             </div>
                                        </div>

                                        <div>
                                             <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                                                  Email Address
                                             </label>
                                             <div className="relative group">
                                                  <i className={`ri-mail-line ${iconClass} group-focus-within:text-blue-600`} />
                                                  <input
                                                       type="email"
                                                       name="email"
                                                       value={formData.email}
                                                       onChange={handleChange}
                                                       autoComplete="email"
                                                       required
                                                       placeholder="Enter your email"
                                                       className={inputClass}
                                                  />
                                             </div>
                                        </div>
                                   </div>

                                   {/* Mobile + DOB */}
                                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        <div>
                                             <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                                                  Mobile Number
                                             </label>
                                             <div className="relative group">
                                                  <i className={`ri-phone-line ${iconClass} group-focus-within:text-blue-600`} />
                                                  <input
                                                       type="tel"
                                                       name="mobile"
                                                       value={formData.mobile}
                                                       onChange={handleChange}
                                                       autoComplete="tel"
                                                       required
                                                       placeholder="Enter mobile number"
                                                       className={inputClass}
                                                  />
                                             </div>
                                        </div>

                                        <div>
                                             <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                                                  Date of Birth
                                             </label>
                                             <div className="relative group">
                                                  <i className={`ri-calendar-line ${iconClass} group-focus-within:text-blue-600`} />
                                                  <input
                                                       type="date"
                                                       name="dob"
                                                       value={formData.dob}
                                                       onChange={handleChange}
                                                       required
                                                       className={`${inputClass} pr-2 text-gray-500`}
                                                  />
                                             </div>
                                        </div>
                                   </div>

                                   {/* Password + Confirm Password */}
                                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        <div>
                                             <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                                                  Password
                                             </label>
                                             <div className="relative group">
                                                  <i className={`ri-lock-line ${iconClass} group-focus-within:text-blue-600`} />
                                                  <input
                                                       type={showPassword ? "text" : "password"}
                                                       name="password"
                                                       value={formData.password}
                                                       onChange={handleChange}
                                                       autoComplete="new-password"
                                                       required
                                                       minLength={8}
                                                       placeholder="Create password"
                                                       className={`${inputClass} pr-11`}
                                                  />
                                                  <button
                                                       type="button"
                                                       onClick={() => setShowPassword((prev) => !prev)}
                                                       aria-label={showPassword ? "Hide password" : "Show password"}
                                                       className="absolute right-3.5 top-1/2 -translate-y-1/2 text-lg text-gray-400 hover:text-blue-600"
                                                  >
                                                       <i className={showPassword ? "ri-eye-off-line" : "ri-eye-line"} />
                                                  </button>
                                             </div>
                                        </div>

                                        <div>
                                             <label className="block text-sm font-semibold text-slate-700 mb-1.5">
                                                  Confirm Password
                                             </label>
                                             <div className="relative group">
                                                  <i className={`ri-lock-password-line ${iconClass} group-focus-within:text-blue-600`} />
                                                  <input
                                                       type={showConfirmPassword ? "text" : "password"}
                                                       name="confirmPassword"
                                                       value={formData.confirmPassword}
                                                       onChange={handleChange}
                                                       autoComplete="new-password"
                                                       required
                                                       minLength={8}
                                                       placeholder="Confirm password"
                                                       className={`${inputClass} pr-11`}
                                                  />
                                                  <button
                                                       type="button"
                                                       onClick={() => setShowConfirmPassword((prev) => !prev)}
                                                       aria-label={
                                                            showConfirmPassword
                                                                 ? "Hide confirm password"
                                                                 : "Show confirm password"
                                                       }
                                                       className="absolute right-3.5 top-1/2 -translate-y-1/2 text-lg text-gray-400 hover:text-blue-600"
                                                  >
                                                       <i className={showConfirmPassword ? "ri-eye-off-line" : "ri-eye-line"} />
                                                  </button>
                                             </div>
                                        </div>
                                   </div>

                                   {/* Terms & Conditions */}
                                   <div className="flex items-start gap-2.5 pt-1">
                                        <input
                                             type="checkbox"
                                             name="terms"
                                             checked={formData.terms}
                                             onChange={handleChange}
                                             required
                                             className="h-4 w-4 mt-0.5 accent-blue-600 cursor-pointer shrink-0"
                                        />
                                        <label className="text-xs sm:text-sm text-gray-500 leading-5">
                                             I agree to the{" "}
                                             <a href="/terms" className="font-semibold text-blue-600 hover:text-blue-700">
                                                  Terms & Conditions
                                             </a>{" "}
                                             and{" "}
                                             <a href="/privacy" className="font-semibold text-blue-600 hover:text-blue-700">
                                                  Privacy Policy
                                             </a>
                                             .
                                        </label>
                                   </div>

                                   {/* Error Message */}
                                   {error && (
                                        <p className="text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg p-2.5">
                                             {error}
                                        </p>
                                   )}

                                   {/* Create Account */}
                                   <button
                                        type="submit"
                                        className="w-full h-11 sm:h-12 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-base font-semibold shadow-lg shadow-blue-200 transition flex items-center justify-center gap-2"
                                   >
                                        Create Account
                                        <i className="ri-arrow-right-line" />
                                   </button>

                                   {/* Divider */}
                                   <div className="flex items-center gap-3 py-1">
                                        <div className="flex-1 h-px bg-gray-200" />
                                        <span className="text-[11px] text-gray-400 font-medium whitespace-nowrap">
                                             OR SIGN UP WITH
                                        </span>
                                        <div className="flex-1 h-px bg-gray-200" />
                                   </div>

                                   {/* Social Signup */}
                                   <div
                                        className="grid grid-cols-2 gap-3"
                                        onClick={() =>
                                             alert(
                                                  "This feature is currently not available. Please register with your details."
                                             )
                                        }
                                   >
                                        <button
                                             type="button"
                                             className="h-10 sm:h-11 rounded-xl border border-gray-200 hover:bg-gray-50 flex items-center justify-center gap-2 transition"
                                        >
                                             <i className="ri-google-fill text-xl text-[#4285F4]" />
                                             <span className="text-sm font-semibold text-slate-600">Google</span>
                                        </button>

                                        <button
                                             type="button"
                                             className="h-10 sm:h-11 rounded-xl border border-gray-200 hover:bg-gray-50 flex items-center justify-center gap-2 transition"
                                        >
                                             <i className="ri-microsoft-fill text-xl text-[#0078D4]" />
                                             <span className="text-sm font-semibold text-slate-600">Microsoft</span>
                                        </button>
                                   </div>

                                   {/* Login Link */}
                                   <p className="text-center text-xs sm:text-sm text-gray-500 pt-1">
                                        Already have an account?
                                        <button
                                             type="button"
                                             onClick={() => navigate("/login")}
                                             className="ml-1.5 font-bold text-blue-600 hover:text-blue-700"
                                        >
                                             Sign In
                                        </button>
                                   </p>

                                   {/* Footer */}
                                   <div className="flex items-center justify-center gap-2 text-[10px] sm:text-xs text-gray-400 pt-1">
                                        <i className="ri-shield-check-line text-emerald-500 text-base" />
                                        Your information is protected with secure encryption.
                                   </div>
                              </form>
                         </div>
                    </div>
               </div>
          </div>
     );
};

export default Register;
