import React, { useEffect, useRef, useState } from "react";
import {
     UserRound,
     Camera,
     Trash2,
     Save,
     Mail,
     ShieldCheck,
     RefreshCw,
} from "lucide-react";

import {
     getAdminProfile,
     updateAdminProfile,
     uploadAdminProfileImage,
     deleteAdminProfileImage,
     requestEmailChangeOTP,
     verifyEmailChangeOTP,
     resendEmailChangeOTP,
} from "../settingsService";

const getError = (error) =>
     error?.response?.data?.message || "Something went wrong. Please try again.";

const ProfileSettings = () => {
     const imageInputRef = useRef(null);

     const [profile, setProfile] = useState(null);
     const [form, setForm] = useState({
          name: "",
          dateOfBirth: "",
          address: "",
     });

     const [loading, setLoading] = useState(true);
     const [saving, setSaving] = useState(false);
     const [imageLoading, setImageLoading] = useState(false);
     const [message, setMessage] = useState("");
     const [error, setError] = useState("");

     const [showEmailForm, setShowEmailForm] = useState(false);
     const [emailForm, setEmailForm] = useState({
          newEmail: "",
          password: "",
     });
     const [otp, setOtp] = useState("");
     const [otpSent, setOtpSent] = useState(false);
     const [emailLoading, setEmailLoading] = useState(false);

     const loadProfile = async () => {
          try {
               setLoading(true);
               setError("");

               const response = await getAdminProfile();
               const data = response.data?.profile;

               setProfile(data);
               setForm({
                    name: data?.name || "",
                    dateOfBirth: data?.dateOfBirth
                         ? String(data.dateOfBirth).slice(0, 10)
                         : "",
                    address: data?.address || "",
               });
          } catch (err) {
               setError(getError(err));
          } finally {
               setLoading(false);
          }
     };

     useEffect(() => {
          loadProfile();
     }, []);

     const handleFormChange = (e) => {
          setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
     };

     const handleSaveProfile = async (e) => {
          e.preventDefault();

          try {
               setSaving(true);
               setMessage("");
               setError("");

               const response = await updateAdminProfile(form);
               const updatedProfile = response.data?.profile;

               if (updatedProfile) {
                    setProfile(updatedProfile);
               }

               setMessage(response.data?.message || "Profile updated successfully.");
               await loadProfile();
          } catch (err) {
               setError(getError(err));
          } finally {
               setSaving(false);
          }
     };

     const handleImageUpload = async (e) => {
          const file = e.target.files?.[0];
          if (!file) return;

          if (!file.type.startsWith("image/")) {
               setError("Please select a valid image file.");
               e.target.value = "";
               return;
          }

          if (file.size > 5 * 1024 * 1024) {
               setError("Image size should not exceed 5 MB.");
               e.target.value = "";
               return;
          }

          try {
               setImageLoading(true);
               setError("");
               setMessage("");

               const formData = new FormData();
               formData.append("profileImage", file);

               const response = await uploadAdminProfileImage(formData);

               setMessage(response.data?.message || "Profile image uploaded.");
               await loadProfile();
          } catch (err) {
               setError(getError(err));
          } finally {
               setImageLoading(false);
               e.target.value = "";
          }
     };

     const handleDeleteImage = async () => {
          if (!window.confirm("Are you sure you want to remove your profile image?")) {
               return;
          }

          try {
               setImageLoading(true);
               setError("");
               setMessage("");

               const response = await deleteAdminProfileImage();

               setMessage(response.data?.message || "Profile image removed.");
               await loadProfile();
          } catch (err) {
               setError(getError(err));
          } finally {
               setImageLoading(false);
          }
     };

     const handleRequestEmailOTP = async (e) => {
          e.preventDefault();

          try {
               setEmailLoading(true);
               setError("");
               setMessage("");

               const response = await requestEmailChangeOTP(emailForm);

               setOtpSent(true);
               setMessage(
                    response.data?.message || "OTP sent to your new email address."
               );
          } catch (err) {
               setError(getError(err));
          } finally {
               setEmailLoading(false);
          }
     };

     const handleVerifyEmailOTP = async (e) => {
          e.preventDefault();

          try {
               setEmailLoading(true);
               setError("");
               setMessage("");

               const response = await verifyEmailChangeOTP({ otp });

               setMessage(response.data?.message || "Email updated successfully.");
               setOtpSent(false);
               setShowEmailForm(false);
               setOtp("");
               setEmailForm({ newEmail: "", password: "" });

               await loadProfile();
          } catch (err) {
               setError(getError(err));
          } finally {
               setEmailLoading(false);
          }
     };

     const handleResendOTP = async () => {
          try {
               setEmailLoading(true);
               setError("");
               setMessage("");

               const response = await resendEmailChangeOTP();
               setMessage(response.data?.message || "OTP sent again.");
          } catch (err) {
               setError(getError(err));
          } finally {
               setEmailLoading(false);
          }
     };

     if (loading) {
          return (
               <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-slate-500">
                    Loading administrator profile...
               </div>
          );
     }

     return (
          <div className="space-y-6">
               <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-6">
                         <h2 className="text-lg font-bold text-slate-800">Profile Information</h2>
                         <p className="mt-1 text-sm text-slate-500">
                              Update your administrator account information.
                         </p>
                    </div>

                    {error && (
                         <div className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
                              {error}
                         </div>
                    )}

                    {message && (
                         <div className="mb-4 rounded-lg bg-green-50 p-3 text-sm text-green-700">
                              {message}
                         </div>
                    )}

                    <div className="mb-7 flex flex-wrap items-center gap-5">
                         <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-full bg-blue-50 text-blue-600">
                              {profile?.profileImage ? (
                                   <img
                                        src={profile.profileImage}
                                        alt="Administrator"
                                        className="h-full w-full object-cover"
                                   />
                              ) : (
                                   <UserRound size={34} />
                              )}
                         </div>

                         <div>
                              <p className="font-semibold text-slate-800">
                                   {profile?.name || "Administrator"}
                              </p>
                              <p className="mt-1 text-sm text-slate-500">
                                   JPG, PNG or other supported image format. Maximum 5 MB.
                              </p>

                              <div className="mt-3 flex flex-wrap gap-2">
                                   <button
                                        type="button"
                                        disabled={imageLoading}
                                        onClick={() => imageInputRef.current?.click()}
                                        className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60"
                                   >
                                        <Camera size={16} />
                                        {imageLoading ? "Please wait..." : "Change Photo"}
                                   </button>

                                   {profile?.profileImage && (
                                        <button
                                             type="button"
                                             disabled={imageLoading}
                                             onClick={handleDeleteImage}
                                             className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50 disabled:opacity-60"
                                        >
                                             <Trash2 size={16} />
                                             Remove
                                        </button>
                                   )}

                                   <input
                                        ref={imageInputRef}
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={handleImageUpload}
                                   />
                              </div>
                         </div>
                    </div>

                    <form onSubmit={handleSaveProfile} className="space-y-5">
                         <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                              <div>
                                   <label className="mb-2 block text-sm font-medium text-slate-700">
                                        Full Name
                                   </label>
                                   <input
                                        name="name"
                                        value={form.name}
                                        onChange={handleFormChange}
                                        required
                                        minLength={2}
                                        maxLength={100}
                                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                   />
                              </div>

                              <div>
                                   <label className="mb-2 block text-sm font-medium text-slate-700">
                                        Date of Birth
                                   </label>
                                   <input
                                        type="date"
                                        name="dateOfBirth"
                                        value={form.dateOfBirth}
                                        onChange={handleFormChange}
                                        className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                   />
                              </div>
                         </div>

                         <div>
                              <label className="mb-2 block text-sm font-medium text-slate-700">
                                   Address
                              </label>
                              <textarea
                                   name="address"
                                   value={form.address}
                                   onChange={handleFormChange}
                                   rows={3}
                                   maxLength={300}
                                   className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                              />
                         </div>

                         <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
                              <p className="text-xs text-slate-400">
                                   Registered:{" "}
                                   {profile?.createdAt
                                        ? new Date(profile.createdAt).toLocaleDateString()
                                        : "Not available"}
                              </p>

                              <button
                                   type="submit"
                                   disabled={saving}
                                   className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                              >
                                   <Save size={17} />
                                   {saving ? "Saving..." : "Save Changes"}
                              </button>
                         </div>
                    </form>
               </div>

               <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-5 flex items-center gap-3">
                         <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                              <Mail size={21} />
                         </div>
                         <div>
                              <h2 className="font-bold text-slate-800">Email Address</h2>
                              <p className="text-sm text-slate-500">
                                   Manage your administrator email address.
                              </p>
                         </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-slate-50 p-4">
                         <div>
                              <p className="text-sm font-semibold text-slate-800">
                                   {profile?.email || "No email available"}
                              </p>
                              <p className="mt-1 flex items-center gap-1 text-xs">
                                   {profile?.isEmailVerified ? (
                                        <span className="flex items-center gap-1 text-green-600">
                                             <ShieldCheck size={14} /> Verified
                                        </span>
                                   ) : (
                                        <span className="text-amber-600">Not verified</span>
                                   )}
                              </p>
                         </div>

                         <button
                              type="button"
                              onClick={() => {
                                   setShowEmailForm((prev) => !prev);
                                   setOtpSent(false);
                                   setError("");
                                   setMessage("");
                              }}
                              className="rounded-lg border border-blue-200 bg-white px-4 py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50"
                         >
                              Change Email
                         </button>
                    </div>

                    {showEmailForm && (
                         <form
                              onSubmit={otpSent ? handleVerifyEmailOTP : handleRequestEmailOTP}
                              className="mt-5 space-y-4 rounded-xl border border-slate-200 p-4"
                         >
                              {!otpSent ? (
                                   <>
                                        <div>
                                             <label className="mb-2 block text-sm font-medium text-slate-700">
                                                  New Email Address
                                             </label>
                                             <input
                                                  type="email"
                                                  required
                                                  value={emailForm.newEmail}
                                                  onChange={(e) =>
                                                       setEmailForm((prev) => ({
                                                            ...prev,
                                                            newEmail: e.target.value,
                                                       }))
                                                  }
                                                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                                  placeholder="Enter new email"
                                             />
                                        </div>

                                        <div>
                                             <label className="mb-2 block text-sm font-medium text-slate-700">
                                                  Current Password
                                             </label>
                                             <input
                                                  type="password"
                                                  required
                                                  value={emailForm.password}
                                                  onChange={(e) =>
                                                       setEmailForm((prev) => ({
                                                            ...prev,
                                                            password: e.target.value,
                                                       }))
                                                  }
                                                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500"
                                                  placeholder="Confirm your password"
                                             />
                                        </div>

                                        <button
                                             disabled={emailLoading}
                                             className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                                        >
                                             {emailLoading ? "Sending..." : "Send Verification OTP"}
                                        </button>
                                   </>
                              ) : (
                                   <>
                                        <div>
                                             <label className="mb-2 block text-sm font-medium text-slate-700">
                                                  Verification OTP
                                             </label>
                                             <input
                                                  inputMode="numeric"
                                                  maxLength={6}
                                                  required
                                                  value={otp}
                                                  onChange={(e) =>
                                                       setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                                                  }
                                                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm tracking-[0.4em] outline-none focus:border-blue-500"
                                                  placeholder="Enter 6-digit OTP"
                                             />
                                        </div>

                                        <div className="flex flex-wrap gap-2">
                                             <button
                                                  disabled={emailLoading || otp.length !== 6}
                                                  className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white disabled:opacity-60"
                                             >
                                                  {emailLoading ? "Verifying..." : "Verify & Update Email"}
                                             </button>

                                             <button
                                                  type="button"
                                                  disabled={emailLoading}
                                                  onClick={handleResendOTP}
                                                  className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-3 text-sm font-medium text-slate-600"
                                             >
                                                  <RefreshCw size={15} /> Resend OTP
                                             </button>
                                        </div>
                                   </>
                              )}
                         </form>
                    )}
               </div>
          </div>
     );
};

export default ProfileSettings;