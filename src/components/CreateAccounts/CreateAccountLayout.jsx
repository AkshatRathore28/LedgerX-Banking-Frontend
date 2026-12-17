
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import SideBar from "../SideBar/SideBar";
import Navbar from "../Navbar/Navbar";
import AxioxInstance from "../../api/AxioxInstance";
import useUserDetails from "../../hooks/GetUserDetails";

const CreateAccountLayout = () => {
     const navigate = useNavigate();
     const { userDetails } = useUserDetails();
     const [accountType, setAccountType] = useState("Saving");
     const [loading, setLoading] = useState(false);
     const [success, setSuccess] = useState(false);
     const [error, setError] = useState("");

     const handleSubmit = async (e) => {
          e.preventDefault();

          try {
               setLoading(true);
               setError("");

               // Account application API
               const response = await AxioxInstance.post(
                    "/accounts/createAccount",
                    {
                         accountType,
                    }
               );

               console.log("Account Request:", response.data);
               setSuccess(true);

          } catch (error) {
               console.log(error);

               setError(
                    error.response?.data?.message ||
                    "Unable to submit your application. Please try again."
               );
          } finally {
               setLoading(false);
          }
     };

     return (
          <div className="flex min-h-screen w-full bg-[#f4f7fc]">

               {/* Sidebar */}
               <SideBar />

               {/* Main Content */}
               <div className="flex flex-1 min-w-0 flex-col">

                    {/* Navbar */}
                    <header className="h-20 shrink-0 bg-white border-b border-gray-100 shadow-sm flex items-center px-4 sm:px-6">
                         <Navbar />
                    </header>

                    <main className="flex-1 p-4 sm:p-6 lg:p-8">

                         {/* Page Heading */}
                         <div className="mb-7">
                              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">
                                   Create New Account
                              </h1>

                              <p className="text-gray-500 mt-2">
                                   Apply for a new bank account with LedgerX Banking.
                              </p>
                         </div>

                         {success ? (

                              /* Success Message */
                              <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-green-100 shadow-sm p-6 sm:p-10 text-center">

                                   <div className="w-20 h-20 mx-auto flex items-center justify-center rounded-full bg-green-100 mb-5">
                                        <i className="ri-checkbox-circle-fill text-green-600 text-5xl"></i>
                                   </div>

                                   <h2 className="text-2xl font-bold text-gray-800">
                                        Application Submitted!
                                   </h2>

                                   <p className="text-gray-500 mt-3 leading-relaxed">
                                        Your account application has been submitted
                                        successfully. Our admin team will verify your
                                        application within 24 hours.
                                   </p>

                                   <div className="mt-6 rounded-xl bg-blue-50 border border-blue-100 p-5 text-left">
                                        <div className="flex gap-3 items-start">
                                             <i className="ri-information-line text-blue-600 text-2xl"></i>

                                             <div>
                                                  <h3 className="font-semibold text-gray-800">
                                                       What's Next?
                                                  </h3>

                                                  <p className="text-sm text-gray-600 mt-1">
                                                       Your account will be created only
                                                       after admin approval. You will be
                                                       notified once your application is
                                                       verified.
                                                  </p>
                                             </div>
                                        </div>
                                   </div>

                                   <button
                                        onClick={() => navigate("/accounts")}
                                        className="mt-7 px-7 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 text-white font-semibold transition"
                                   >
                                        Go to Accounts
                                   </button>
                              </div>

                         ) : (

                              <form
                                   onSubmit={handleSubmit}
                                   className="max-w-5xl mx-auto"
                              >

                                   {/* Account Type */}
                                   <section className="bg-white border border-gray-100 shadow-sm rounded-2xl p-5 sm:p-7">

                                        <h2 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                                             <i className="ri-bank-card-line text-blue-500 text-xl"></i>
                                             Select Account Type
                                        </h2>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                                             {/* Saving Account */}
                                             <button
                                                  type="button"
                                                  onClick={() => setAccountType("SAVING")}
                                                  className={`text-left p-5 rounded-xl border-2 transition ${accountType === "SAVING"
                                                       ? "border-blue-500 bg-blue-50"
                                                       : "border-gray-200 hover:border-blue-300"
                                                       }`}
                                             >
                                                  <div className="flex items-center justify-between">
                                                       <div className="flex items-center gap-4">
                                                            <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center">
                                                                 <i className="ri-safe-2-fill text-blue-500 text-3xl"></i>
                                                            </div>

                                                            <div>
                                                                 <h3 className="font-bold text-gray-800">
                                                                      Savings Account
                                                                 </h3>
                                                                 <p className="text-sm text-gray-500 mt-1">
                                                                      For personal banking
                                                                 </p>
                                                            </div>
                                                       </div>

                                                       <i className={`text-2xl ${accountType === "SAVING"
                                                            ? "ri-checkbox-circle-fill text-blue-500"
                                                            : "ri-checkbox-blank-circle-line text-gray-300"
                                                            }`}></i>
                                                  </div>

                                                  <p className="text-sm text-gray-500 mt-4">
                                                       Save money, earn interest and
                                                       manage your daily transactions.
                                                  </p>
                                             </button>

                                             {/* Current Account */}
                                             <button
                                                  type="button"
                                                  onClick={() => setAccountType("CURRENT")}
                                                  className={`text-left p-5 rounded-xl border-2 transition ${accountType === "CURRENT"
                                                       ? "border-blue-500 bg-blue-50"
                                                       : "border-gray-200 hover:border-blue-300"
                                                       }`}
                                             >
                                                  <div className="flex items-center justify-between">
                                                       <div className="flex items-center gap-4">
                                                            <div className="w-14 h-14 rounded-xl bg-indigo-50 flex items-center justify-center">
                                                                 <i className="ri-briefcase-4-fill text-blue-500 text-3xl"></i>
                                                            </div>

                                                            <div>
                                                                 <h3 className="font-bold text-gray-800">
                                                                      Current Account
                                                                 </h3>
                                                                 <p className="text-sm text-gray-500 mt-1">
                                                                      For business banking
                                                                 </p>
                                                            </div>
                                                       </div>

                                                       <i className={`text-2xl ${accountType === "CURRENT"
                                                            ? "ri-checkbox-circle-fill text-blue-500"
                                                            : "ri-checkbox-blank-circle-line text-gray-300"
                                                            }`}></i>
                                                  </div>

                                                  <p className="text-sm text-gray-500 mt-4">
                                                       Manage business finances and
                                                       frequent transactions easily.
                                                  </p>
                                             </button>

                                        </div>
                                   </section>

                                   {/* Account Holder Details */}
                                   <section className="bg-white border border-gray-100 shadow-sm rounded-2xl p-5 sm:p-7 mt-6">

                                        <h2 className="text-lg font-bold text-gray-800 mb-5 flex items-center gap-2">
                                             <i className="ri-user-3-line text-blue-500 text-xl"></i>
                                             Account Applicant Details
                                        </h2>

                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

                                             <div>
                                                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                       Account Type
                                                  </label>

                                                  <input
                                                       type="text"
                                                       value={
                                                            accountType === "Saving"
                                                                 ? "Savings Account"
                                                                 : "Current Account"
                                                       }
                                                       readOnly
                                                       className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-600 outline-none"
                                                  />
                                             </div>

                                             <div>
                                                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                       Applicant Name
                                                  </label>

                                                  <input
                                                       type="text"
                                                       value={userDetails?.name || ""}
                                                       readOnly
                                                       className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-600 outline-none"
                                                  />
                                             </div>

                                             <div>
                                                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                       Applicant Email
                                                  </label>

                                                  <input
                                                       type="text"
                                                       value={userDetails?.email || ""}
                                                       readOnly
                                                       className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-600 outline-none"
                                                  />
                                             </div>
                                             <div>
                                                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                                                       Applicant Mobile Number
                                                  </label>

                                                  <input
                                                       type="text"
                                                       value={userDetails?.mobile || ""}
                                                       readOnly
                                                       className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-gray-600 outline-none"
                                                  />
                                             </div>

                                        </div>
                                   </section>

                                   {/* Verification Information */}
                                   <section className="bg-blue-50 border border-blue-100 rounded-2xl p-5 sm:p-6 mt-6">

                                        <h3 className="font-bold text-gray-800 flex items-center gap-2">
                                             <i className="ri-information-line text-blue-500 text-xl"></i>
                                             Account Application Information
                                        </h3>

                                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-5">

                                             <div className="flex gap-3">
                                                  <i className="ri-shield-check-line text-blue-500 text-2xl"></i>
                                                  <div>
                                                       <h4 className="font-semibold text-gray-800 text-sm">
                                                            Secure Application
                                                       </h4>
                                                       <p className="text-xs text-gray-500 mt-1">
                                                            Your request is securely submitted.
                                                       </p>
                                                  </div>
                                             </div>

                                             <div className="flex gap-3">
                                                  <i className="ri-time-line text-blue-500 text-2xl"></i>
                                                  <div>
                                                       <h4 className="font-semibold text-gray-800 text-sm">
                                                            Within 24 Hours
                                                       </h4>
                                                       <p className="text-xs text-gray-500 mt-1">
                                                            Admin will verify your request.
                                                       </p>
                                                  </div>
                                             </div>

                                             <div className="flex gap-3">
                                                  <i className="ri-checkbox-circle-line text-blue-500 text-2xl"></i>
                                                  <div>
                                                       <h4 className="font-semibold text-gray-800 text-sm">
                                                            Admin Approval
                                                       </h4>
                                                       <p className="text-xs text-gray-500 mt-1">
                                                            Account activates after approval.
                                                       </p>
                                                  </div>
                                             </div>

                                        </div>
                                   </section>

                                   {/* Error Message */}
                                   {error && (
                                        <div className="mt-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
                                             <i className="ri-error-warning-line mr-2"></i>
                                             {error}
                                        </div>
                                   )}

                                   {/* Buttons */}
                                   <div className="flex flex-col-reverse sm:flex-row justify-between gap-3 mt-7">

                                        <button
                                             type="button"
                                             onClick={() => navigate(-1)}
                                             className="px-6 py-3 rounded-xl border border-gray-300 text-gray-700 font-semibold hover:bg-gray-100 transition"
                                        >
                                             <i className="ri-arrow-left-line mr-2"></i>
                                             Back
                                        </button>

                                        <button
                                             type="submit"
                                             disabled={loading}
                                             className="px-7 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 disabled:opacity-60 text-white font-semibold shadow-sm transition"
                                        >
                                             {loading ? (
                                                  <>
                                                       <i className="ri-loader-4-line animate-spin mr-2"></i>
                                                       Submitting...
                                                  </>
                                             ) : (
                                                  <>
                                                       <i className="ri-send-plane-fill mr-2"></i>
                                                       Submit Application
                                                  </>
                                             )}
                                        </button>

                                   </div>

                              </form>
                         )}

                    </main>
               </div>
          </div>
     );
};

export default CreateAccountLayout;
