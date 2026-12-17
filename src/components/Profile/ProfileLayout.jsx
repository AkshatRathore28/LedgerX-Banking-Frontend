
import React, { useCallback, useEffect, useState } from "react";
import SideBar from "../SideBar/SideBar";
import AxiosInstance from "../../api/AxioxInstance";

import {
     UserRound,
     ShieldCheck,
     Bell,
     LockKeyhole,
     Languages,
     Camera,
     Save,
     Eye,
     EyeOff,
     CheckCircle2,
     Mail,
     Phone,
     X,
     RefreshCw,
} from "lucide-react";


// ==========================================
// INITIAL USER DATA
// ==========================================

const initialUser = {
     fullName: "",
     email: "",
     phone: "",
     dateOfBirth: "",
     address: "",
};


// ==========================================
// MAIN PROFILE SETTINGS PAGE
// ==========================================

const ProfileSettingsPage = () => {

     const [activeTab, setActiveTab] = useState("personal");

     const [userData, setUserData] = useState(initialUser);

     const [profileImage, setProfileImage] = useState(null);
     const [imageUploading, setImageUploading] = useState(false);

     const [successMessage, setSuccessMessage] = useState("");
     const [errorMessage, setErrorMessage] = useState("");
     const [loading, setLoading] = useState(true);
     const [saving, setSaving] = useState(false);

     // Contact change request history
     const [contactRequests, setContactRequests] = useState([]);
     const [contactRequestsLoading, setContactRequestsLoading] = useState(true);
     const [contactRequestsError, setContactRequestsError] = useState("");

     const fetchContactRequests = useCallback(async () => {
          try {
               setContactRequestsLoading(true);
               setContactRequestsError("");

               const response = await AxiosInstance.get(
                    "/users/contact-change-requests"
               );

               setContactRequests(response.data?.requests || []);
          } catch (error) {
               console.error("Fetch contact requests error:", error);
               setContactRequestsError(
                    error.response?.data?.message ||
                    "Unable to load contact change request history."
               );
          } finally {
               setContactRequestsLoading(false);
          }
     }, []);

     useEffect(() => {
          fetchContactRequests();
     }, [fetchContactRequests]);

     // Fetch logged-in user information from backend.
     // This is reusable so the profile can refresh after email verification
     // in another browser tab and when the user returns to this tab.
     const fetchUserInfo = useCallback(async () => {
          try {
               setLoading(true);
               setErrorMessage("");

               const response = await AxiosInstance.get("/users/user-info");
               const user = response.data?.user;

               if (!user) {
                    throw new Error("User information was not returned by the server.");
               }

               setUserData({
                    fullName: user.name || "",
                    email: user.email || "",
                    phone: user.mobile || "",
                    dateOfBirth: user.dateOfBirth
                         ? new Date(user.dateOfBirth).toISOString().slice(0, 10)
                         : "",
                    address: user.address || "",
               });
          } catch (error) {
               console.error("Fetch profile error:", error);
               setErrorMessage(
                    error.response?.data?.message ||
                    error.message ||
                    "Unable to load your profile information."
               );
          } finally {
               setLoading(false);
          }
     }, []);

     useEffect(() => {
          fetchUserInfo();

          const refreshProfileWhenVisible = () => {
               if (document.visibilityState === "visible") {
                    fetchUserInfo();
                    fetchContactRequests();
               }
          };

          window.addEventListener("focus", refreshProfileWhenVisible);
          document.addEventListener("visibilitychange", refreshProfileWhenVisible);

          return () => {
               window.removeEventListener("focus", refreshProfileWhenVisible);
               document.removeEventListener("visibilitychange", refreshProfileWhenVisible);
          };
     }, [fetchUserInfo, fetchContactRequests]);

     // Fetch the logged-in user's saved profile image
     useEffect(() => {
          const fetchProfileImage = async () => {
               try {
                    const response = await AxiosInstance.get(
                         "/users/fetch-profile-image"
                    );

                    const imageUri = response.data?.profileImage?.uri;
                    setProfileImage(imageUri || null);
               } catch (error) {
                    console.error("Fetch profile image error:", error);
                    setErrorMessage(
                         error.response?.data?.message ||
                         "Unable to load your profile photo."
                    );
               }
          };

          fetchProfileImage();
     }, []);

     // Profile image preview cleanup
     useEffect(() => {
          return () => {
               if (profileImage?.startsWith("blob:")) {
                    URL.revokeObjectURL(profileImage);
               }
          };
     }, [profileImage]);


     // Upload selected profile photo to the backend
     const handlePhotoChange = async (file) => {
          if (!file) return;

          if (!file.type.startsWith("image/")) {
               setErrorMessage("Please select a valid image.");
               setSuccessMessage("");
               return;
          }

          if (file.size > 5 * 1024 * 1024) {
               setErrorMessage("Image must be smaller than 5 MB.");
               setSuccessMessage("");
               return;
          }

          const previousImage = profileImage;
          const previewUrl = URL.createObjectURL(file);
          const formData = new FormData();
          formData.append("image", file);

          // Show a local preview while the image is uploading.
          setProfileImage(previewUrl);
          setImageUploading(true);
          setSuccessMessage("");
          setErrorMessage("");

          try {
               const response = await AxiosInstance.post(
                    "/users/upload-profile-image",
                    formData
               );

               const uploadedImageUrl = response.data?.profileImage?.uri;

               if (!uploadedImageUrl) {
                    throw new Error("The server did not return the uploaded image URL.");
               }

               setProfileImage(uploadedImageUrl);
               setSuccessMessage(
                    response.data?.message || "Profile photo uploaded successfully."
               );
          } catch (error) {
               console.error("Upload profile image error:", error);
               setProfileImage(previousImage || null);
               setErrorMessage(
                    error.response?.data?.message ||
                    error.message ||
                    "Unable to upload profile photo. Please try again."
               );
          } finally {
               setImageUploading(false);
          }
     };

     // Update name, date of birth and address.
     // Email and mobile are intentionally excluded because they use
     // the secure contact-change-request workflow in the backend.
     const handleUpdateProfile = async (event) => {
          event.preventDefault();

          try {
               setSaving(true);
               setSuccessMessage("");
               setErrorMessage("");

               const payload = {
                    name: userData.fullName.trim(),
                    dateOfBirth: userData.dateOfBirth || null,
                    address: userData.address.trim(),
               };

               const response = await AxiosInstance.patch(
                    "/users/update-user-info",
                    payload
               );

               const updatedUser = response.data?.user;

               if (updatedUser) {
                    setUserData((previous) => ({
                         ...previous,
                         fullName: updatedUser.name ?? previous.fullName,
                         email: updatedUser.email ?? previous.email,
                         phone: updatedUser.mobile ?? previous.phone,
                         dateOfBirth: updatedUser.dateOfBirth
                              ? new Date(updatedUser.dateOfBirth).toISOString().slice(0, 10)
                              : "",
                         address: updatedUser.address ?? "",
                    }));
               }

               setSuccessMessage(
                    response.data?.message || "Profile updated successfully."
               );
          } catch (error) {
               console.error("Update profile error:", error);
               setErrorMessage(
                    error.response?.data?.message ||
                    "Unable to update profile. Please try again."
               );
          } finally {
               setSaving(false);
          }
     };


     // Dynamic settings content
     const renderSettingsContent = () => {

          switch (activeTab) {

               case "personal":
                    return (
                         <PersonalInformation
                              userData={userData}
                              setUserData={setUserData}
                              onSubmit={handleUpdateProfile}
                              loading={loading}
                              saving={saving}
                              contactRequests={contactRequests}
                              contactRequestsLoading={contactRequestsLoading}
                              contactRequestsError={contactRequestsError}
                              onRefreshContactRequests={fetchContactRequests}
                         />
                    );

               case "security":
                    return <SecuritySettings />;

               case "notifications":
                    return <NotificationSettings />;

               case "privacy":
                    return <PrivacySettings />;

               case "language":
                    return <LanguageSettings />;

               default:
                    return null;
          }
     };


     return (
          <div className="flex min-h-screen w-full bg-gray-50">
               <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen">
                    <SideBar />
               </aside>
               <div className="min-h-full w-full bg-slate-50 p-4 sm:p-6 lg:p-8">
                    {/* Sidebar */}

                    <div className="mx-auto max-w-[1500px]">

                         {/* Page Heading */}

                         <div className="mb-6">

                              <h1 className="text-2xl font-bold text-slate-800 sm:text-3xl">
                                   Profile & Settings
                              </h1>

                              <p className="mt-2 text-sm text-slate-500">
                                   Manage your personal information and account preferences.
                              </p>

                         </div>


                         {/* Main Layout */}

                         <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[0.85fr_1.4fr]">


                              {/* LEFT PANEL */}

                              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">


                                   {/* Profile Card */}

                                   <ProfileCard
                                        userData={userData}
                                        profileImage={profileImage}
                                        onPhotoChange={handlePhotoChange}
                                        imageUploading={imageUploading}
                                   />


                                   <div className="my-7 border-t border-slate-100" />


                                   {/* Settings Navigation */}

                                   <SettingsTabs
                                        activeTab={activeTab}
                                        setActiveTab={(tab) => {
                                             setActiveTab(tab);
                                             setSuccessMessage("");
                                        }}
                                   />

                              </div>


                              {/* RIGHT PANEL */}

                              <div className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 lg:p-8">

                                   {loading && activeTab === "personal" ? (
                                        <div className="py-10 text-center text-sm text-slate-500">
                                             Loading your profile...
                                        </div>
                                   ) : (
                                        <>
                                             {errorMessage && (
                                                  <div role="alert" className="mb-5 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                                                       {errorMessage}
                                                  </div>
                                             )}

                                             {successMessage && (
                                                  <div role="status" className="mb-5 flex items-center gap-2 rounded-lg bg-green-50 p-3 text-sm text-green-700">
                                                       <CheckCircle2 size={18} />
                                                       {successMessage}
                                                  </div>
                                             )}

                                             {renderSettingsContent()}
                                        </>
                                   )}

                              </div>

                         </div>

                    </div>

               </div>
          </div>

     );

};


// ==========================================
// PROFILE CARD COMPONENT
// ==========================================

function ProfileCard({ userData, profileImage, onPhotoChange, imageUploading }) {

     const fileInputRef = React.useRef(null);

     const handleFileChange = (event) => {

          const file = event.target.files?.[0];

          if (file) {
               onPhotoChange(file);
          }

          event.target.value = "";
     };


     return (

          <div className="flex flex-col items-center gap-4 sm:flex-row">

               {/* Profile Image */}

               <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-blue-50 bg-blue-100">

                    {profileImage ? (

                         <img
                              src={profileImage}
                              alt="Profile"
                              className="h-full w-full object-cover"
                         />

                    ) : (

                         <UserRound size={42} className="text-blue-600" />

                    )}

               </div>


               {/* Profile Details */}

               <div className="flex flex-col items-center gap-2 sm:items-start">

                    <div className="text-center sm:text-left">

                         <h2 className="text-lg font-bold text-slate-800">
                              {userData.fullName}
                         </h2>

                         <p className="text-sm text-slate-500">
                              {userData.email}
                         </p>

                    </div>


                    <input
                         ref={fileInputRef}
                         type="file"
                         accept="image/*"
                         className="hidden"
                         onChange={handleFileChange}
                    />


                    <button
                         type="button"
                         disabled={imageUploading}
                         onClick={() => fileInputRef.current?.click()}
                         className="flex items-center gap-2 rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600 transition hover:bg-blue-100 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                         <Camera size={16} />
                         {imageUploading ? "Uploading..." : "Change Photo"}
                    </button>

               </div>

          </div>

     );

}


// ==========================================
// SETTINGS TABS COMPONENT
// ==========================================

function SettingsTabs({ activeTab, setActiveTab }) {

     const settingsOptions = [

          {
               id: "personal",
               label: "Personal Information",
               icon: UserRound,
          },

          {
               id: "security",
               label: "Security",
               icon: ShieldCheck,
          },

          {
               id: "notifications",
               label: "Notifications",
               icon: Bell,
          },

          {
               id: "privacy",
               label: "Privacy",
               icon: LockKeyhole,
          },

          {
               id: "language",
               label: "Language",
               icon: Languages,
          },

     ];


     return (

          <div className="flex flex-col gap-2">

               {settingsOptions.map((item) => {

                    const Icon = item.icon;

                    const isActive = activeTab === item.id;


                    return (

                         <button
                              key={item.id}
                              type="button"
                              onClick={() => setActiveTab(item.id)}
                              aria-current={isActive ? "page" : undefined}
                              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition-all duration-200
              
              ${isActive
                                        ? "bg-blue-50 text-blue-600"
                                        : "text-slate-600 hover:bg-slate-50 hover:text-blue-600"
                                   }
            `}
                         >

                              <Icon size={20} />

                              {item.label}

                         </button>

                    );

               })}

          </div>

     );

}


// ==========================================
// REUSABLE INPUT FIELD
// ==========================================

function SettingsField({
     label,
     name,
     type = "text",
     value,
     onChange,
     placeholder,
     required = false,
     disabled = false,
}) {

     return (

          <div className="flex flex-col gap-2">

               <label
                    htmlFor={name}
                    className="text-sm font-medium text-slate-600"
               >
                    {label}
               </label>


               <input
                    id={name}
                    name={name}
                    type={type}
                    value={value ?? ""}
                    onChange={onChange}
                    placeholder={placeholder}
                    required={required}
                    disabled={disabled}
                    className={`w-full rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100 ${disabled ? "cursor-not-allowed bg-slate-100 text-slate-500" : "bg-white focus:border-blue-500 focus:ring-2 focus:ring-blue-100"}`}
               />

          </div>

     );

}


// ==========================================
// PERSONAL INFORMATION COMPONENT
// ==========================================

function PersonalInformation({
     userData,
     setUserData,
     onSubmit,
     loading,
     saving,
     contactRequests,
     contactRequestsLoading,
     contactRequestsError,
     onRefreshContactRequests,
}) {

     const [showContactModal, setShowContactModal] = useState(false);
     const [contactType, setContactType] = useState("EMAIL");
     const [newContactValue, setNewContactValue] = useState("");
     const [currentPassword, setCurrentPassword] = useState("");
     const [contactSubmitting, setContactSubmitting] = useState(false);
     const [contactMessage, setContactMessage] = useState("");
     const [contactMessageType, setContactMessageType] = useState("");

     // Resend verification email state
     const [resendingRequestId, setResendingRequestId] = useState(null);
     const [resendMessage, setResendMessage] = useState("");
     const [resendMessageType, setResendMessageType] = useState("");

     const openContactModal = (type) => {
          setContactType(type);
          setNewContactValue("");
          setCurrentPassword("");
          setContactMessage("");
          setContactMessageType("");
          setShowContactModal(true);
     };

     const handleContactRequest = async (event) => {
          event.preventDefault();

          if (!newContactValue.trim() || !currentPassword) {
               setContactMessage("Please enter the new contact detail and current password.");
               setContactMessageType("error");
               return;
          }

          try {
               setContactSubmitting(true);
               setContactMessage("");

               const response = await AxiosInstance.post(
                    "/users/contact-change-request",
                    {
                         requestType: contactType,
                         newValue: newContactValue.trim(),
                         password: currentPassword,
                    }
               );

               setContactMessage(
                    response.data?.message || "Contact change request submitted successfully."
               );
               setContactMessageType("success");
               setNewContactValue("");
               setCurrentPassword("");
               await onRefreshContactRequests();
               setShowContactModal(false);
          } catch (error) {
               console.error("Contact change request error:", error);
               setContactMessage(
                    error.response?.data?.message ||
                    "Unable to submit contact change request. Please try again."
               );
               setContactMessageType("error");
          } finally {
               setContactSubmitting(false);
          }
     };

     // Resend verification email for an approved email change request
     const resendVerification = async (requestId) => {
          try {
               console.log("Resend Verification Email function called");
               setResendingRequestId(requestId);
               setResendMessage("");
               setResendMessageType("");

               const response = await AxiosInstance.post(
                    `/users/contact-change-requests/${requestId}/resend-verification`
               );
               console.log("Response : resend Verification email : ", response.data);
               setResendMessage(
                    response.data?.message || "A new verification email has been sent."
               );
               setResendMessageType("success");

               await onRefreshContactRequests();
          } catch (error) {
               console.error("Resend verification email error:", error);
               setResendMessage(
                    error.response?.data?.message ||
                    "Unable to resend verification email. Please try again."
               );
               setResendMessageType("error");
          } finally {
               setResendingRequestId(null);
          }
     };

     const statusClass = (status) => {
          switch (status) {
               case "PENDING":
                    return "bg-amber-50 text-amber-700";
               case "APPROVED":
                    return "bg-blue-50 text-blue-700";
               case "REJECTED":
                    return "bg-red-50 text-red-700";
               case "COMPLETED":
                    return "bg-green-50 text-green-700";
               default:
                    return "bg-slate-100 text-slate-600";
          }
     };

     const handleChange = (event) => {

          const { name, value } = event.target;

          setUserData((previous) => ({
               ...previous,
               [name]: value,
          }));

     };


     return (

          <>
               <form onSubmit={onSubmit} className="space-y-5">

                    <h2 className="mb-6 text-lg font-bold text-slate-800">
                         Personal Information
                    </h2>


                    <SettingsField
                         label="Full Name"
                         name="fullName"
                         value={userData.fullName}
                         onChange={handleChange}
                         placeholder="Enter your full name"
                         required
                    />


                    <div className="space-y-2">
                         <SettingsField
                              label="Email Address"
                              name="email"
                              type="email"
                              value={userData.email}
                              onChange={handleChange}
                              placeholder="Email address"
                              disabled
                         />
                         <button
                              type="button"
                              onClick={() => openContactModal("EMAIL")}
                              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
                         >
                              <Mail size={16} /> Change Email Address
                         </button>
                    </div>

                    <div className="space-y-2">
                         <SettingsField
                              label="Phone Number"
                              name="phone"
                              type="tel"
                              value={userData.phone}
                              onChange={handleChange}
                              placeholder="Mobile number"
                              disabled
                         />
                         <button
                              type="button"
                              onClick={() => openContactModal("MOBILE")}
                              className="inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700"
                         >
                              <Phone size={16} /> Change Mobile Number
                         </button>
                    </div>


                    <SettingsField
                         label="Date of Birth"
                         name="dateOfBirth"
                         type="date"
                         value={userData.dateOfBirth}
                         onChange={handleChange}
                    />


                    <SettingsField
                         label="Address"
                         name="address"
                         value={userData.address}
                         onChange={handleChange}
                         placeholder="Enter your address"
                    />


                    <p className="text-xs leading-5 text-slate-500">
                         Email and mobile number changes require the secure contact verification and approval process.
                    </p>

                    <button
                         type="submit"
                         disabled={loading || saving || !userData.fullName.trim()}
                         className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                         <Save size={18} />
                         {saving ? "Updating..." : "Update Profile"}
                    </button>

                    {/* Contact change request history */}
                    <div className="mt-8 border-t border-slate-100 pt-6">
                         <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                              <div>
                                   <h3 className="text-base font-bold text-slate-800">Contact Change Requests</h3>
                                   <p className="mt-1 text-xs text-slate-500">Track the status of your email and mobile number change requests.</p>
                              </div>
                              <button
                                   type="button"
                                   onClick={onRefreshContactRequests}
                                   disabled={contactRequestsLoading}
                                   className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                              >
                                   <RefreshCw size={14} className={contactRequestsLoading ? "animate-spin" : ""} />
                                   Refresh
                              </button>
                         </div>

                         {contactRequestsLoading ? (
                              <p className="py-4 text-sm text-slate-500">Loading request history...</p>
                         ) : contactRequestsError ? (
                              <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                                   {contactRequestsError}
                              </div>
                         ) : contactRequests.length === 0 ? (
                              <div className="rounded-xl border border-dashed border-slate-200 p-5 text-center text-sm text-slate-500">
                                   You have not submitted any contact change requests yet.
                              </div>
                         ) : (
                              <div className="space-y-3">
                                   {contactRequests.map((request) => (
                                        <div key={request._id} className="rounded-xl border border-slate-200 p-4">
                                             <div className="flex flex-wrap items-center justify-between gap-2">
                                                  <p className="text-sm font-semibold text-slate-800">
                                                       {request.requestType === "EMAIL" ? "Email Change" : "Mobile Number Change"}
                                                  </p>
                                                  <span className={`rounded-full px-3 py-1 text-xs font-bold ${statusClass(request.status)}`}>
                                                       {request.status}
                                                  </span>
                                             </div>
                                             <div className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
                                                  <p className="break-all text-slate-500">Current: <span className="font-medium text-slate-700">{request.oldValue}</span></p>
                                                  <p className="break-all text-slate-500">Requested: <span className="font-medium text-slate-700">{request.newValue}</span></p>
                                             </div>
                                             <p className="mt-2 text-xs text-slate-400">
                                                  Submitted: {request.createdAt ? new Date(request.createdAt).toLocaleString() : "—"}
                                             </p>
                                             {request.adminRemark && (
                                                  <div className="mt-3 rounded-lg bg-slate-50 p-3 text-sm text-slate-600">
                                                       <span className="font-semibold text-slate-700">Admin remark: </span>
                                                       {request.adminRemark}
                                                  </div>
                                             )}
                                             {request.status === "APPROVED" && request.requestType === "EMAIL" && (
                                                  <div className="mt-3 space-y-2">
                                                       <p className="text-xs text-blue-700">
                                                            Approved. Please verify your new email address using the link sent to it.
                                                       </p>

                                                       <button
                                                            type="button"
                                                            onClick={() => resendVerification(request._id)}
                                                            disabled={resendingRequestId === request._id}
                                                            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                                                       >
                                                            <RefreshCw
                                                                 size={14}
                                                                 className={resendingRequestId === request._id ? "animate-spin" : ""}
                                                            />
                                                            {resendingRequestId === request._id
                                                                 ? "Sending..."
                                                                 : "Resend Verification Email"}
                                                       </button>

                                                       {resendMessage && (
                                                            <p
                                                                 role="status"
                                                                 className={`rounded-lg p-2 text-xs ${resendMessageType === "success"
                                                                      ? "bg-green-50 text-green-700"
                                                                      : "bg-red-50 text-red-700"
                                                                      }`}
                                                            >
                                                                 {resendMessage}
                                                            </p>
                                                       )}
                                                  </div>
                                             )}
                                             {request.status === "APPROVED" && request.requestType === "MOBILE" && (
                                                  <p className="mt-2 text-xs text-amber-700">
                                                       Approved, but mobile update is awaiting SMS OTP verification support.
                                                  </p>
                                             )}
                                        </div>
                                   ))}
                              </div>
                         )}
                    </div>


               </form>

               {/* Contact change request modal */}
               {showContactModal && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
                         <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
                              <div className="mb-5 flex items-center justify-between gap-3">
                                   <h3 className="text-lg font-bold text-slate-800">
                                        Change {contactType === "EMAIL" ? "Email Address" : "Mobile Number"}
                                   </h3>
                                   <button
                                        type="button"
                                        onClick={() => setShowContactModal(false)}
                                        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                                        aria-label="Close dialog"
                                   >
                                        <X size={18} />
                                   </button>
                              </div>

                              <div className="space-y-4">
                                   <div>
                                        <label className="mb-2 block text-sm font-medium text-slate-600" htmlFor="newContactValue">
                                             New {contactType === "EMAIL" ? "Email Address" : "Mobile Number"}
                                        </label>
                                        <input
                                             id="newContactValue"
                                             type={contactType === "EMAIL" ? "email" : "tel"}
                                             value={newContactValue}
                                             onChange={(event) => setNewContactValue(event.target.value)}
                                             placeholder={contactType === "EMAIL" ? "Enter new email address" : "Enter 10-digit mobile number"}
                                             maxLength={contactType === "MOBILE" ? 10 : undefined}
                                             required
                                             disabled={contactSubmitting}
                                             className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                        />
                                   </div>

                                   <div>
                                        <label className="mb-2 block text-sm font-medium text-slate-600" htmlFor="contactCurrentPassword">
                                             Current Password
                                        </label>
                                        <input
                                             id="contactCurrentPassword"
                                             type="password"
                                             value={currentPassword}
                                             onChange={(event) => setCurrentPassword(event.target.value)}
                                             placeholder="Enter your current password"
                                             autoComplete="current-password"
                                             required
                                             disabled={contactSubmitting}
                                             className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                        />
                                   </div>

                                   {contactMessage && (
                                        <p role="alert" className={`rounded-lg p-3 text-sm ${contactMessageType === "success" ? "bg-green-50 text-green-700" : "bg-red-50 text-red-700"}`}>
                                             {contactMessage}
                                        </p>
                                   )}

                                   <p className="text-xs leading-5 text-slate-500">
                                        Your request will be sent for admin review. Email changes also require verification through the new email address.
                                   </p>

                                   <div className="flex gap-3 pt-2">
                                        <button
                                             type="button"
                                             onClick={() => setShowContactModal(false)}
                                             disabled={contactSubmitting}
                                             className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
                                        >
                                             Cancel
                                        </button>
                                        <button
                                             type="button"
                                             onClick={() => handleContactRequest({ preventDefault: () => { } })}
                                             disabled={contactSubmitting}
                                             className="w-full rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                                        >
                                             {contactSubmitting ? "Submitting..." : "Submit Request"}
                                        </button>
                                   </div>
                              </div>
                         </div>
                    </div>
               )}

          </>

     );

}


// ==========================================
// SECURITY SETTINGS COMPONENT
// ==========================================


function SecuritySettings() {

     const [showPassword, setShowPassword] = useState(false);

     const [passwordData, setPasswordData] = useState({
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
     });
     console.log("Password Data : ", passwordData);
     const [message, setMessage] = useState("");
     const [messageType, setMessageType] = useState("");
     const [updating, setUpdating] = useState(false);


     // Handle input changes
     const handleChange = (event) => {

          const { name, value } = event.target;

          setPasswordData((previous) => ({
               ...previous,
               [name]: value,
          }));

          setMessage("");
          setMessageType("");

     };


     // Change Password API
     const handleSubmit = async (event) => {

          event.preventDefault();

          setMessage("");
          setMessageType("");


          // Frontend validation
          if (passwordData.newPassword !== passwordData.confirmPassword) {

               setMessage("New password and confirm password do not match.");
               setMessageType("error");
               return;

          }


          if (passwordData.currentPassword === passwordData.newPassword) {

               setMessage("New password must be different from current password.");
               setMessageType("error");
               return;

          }


          if (passwordData.newPassword.length < 8) {

               setMessage("Password must contain at least 8 characters.");
               setMessageType("error");
               return;

          }


          try {

               setUpdating(true);

               const response = await AxiosInstance.post(
                    "/auth/change-password",
                    passwordData
               );


               setMessage(
                    response.data?.message || "Password updated successfully."
               );

               setMessageType("success");


               // Clear password fields after successful update
               setPasswordData({
                    currentPassword: "",
                    newPassword: "",
                    confirmPassword: "",
               });


          } catch (error) {

               console.error("Change Password Error:", error);

               setMessage(
                    error.response?.data?.message ||
                    error.response?.data?.error ||
                    "Unable to update password. Please try again."
               );

               setMessageType("error");

          } finally {

               setUpdating(false);

          }

     };


     return (

          <form onSubmit={handleSubmit} className="space-y-5">

               <h2 className="text-lg font-bold text-slate-800">
                    Security Settings
               </h2>

               <p className="text-sm text-slate-500">
                    Manage your password and account security.
               </p>


               {[
                    ["currentPassword", "Current Password"],
                    ["newPassword", "New Password"],
                    ["confirmPassword", "Confirm New Password"],
               ].map(([name, label]) => (

                    <div key={name} className="flex flex-col gap-2">

                         <label
                              className="text-sm font-medium text-slate-600"
                              htmlFor={name}
                         >
                              {label}
                         </label>


                         <div className="relative">

                              <input
                                   id={name}
                                   name={name}
                                   type={showPassword ? "text" : "password"}
                                   value={passwordData[name]}
                                   onChange={handleChange}
                                   required
                                   minLength={
                                        name === "currentPassword" ? undefined : 8
                                   }
                                   autoComplete={
                                        name === "currentPassword"
                                             ? "current-password"
                                             : "new-password"
                                   }
                                   disabled={updating}
                                   className="w-full rounded-xl border border-slate-200 px-4 py-3 pr-12 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100"
                              />


                              <button
                                   type="button"
                                   onClick={() => setShowPassword((previous) => !previous)}
                                   className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400"
                                   aria-label={
                                        showPassword ? "Hide passwords" : "Show passwords"
                                   }
                              >
                                   {showPassword
                                        ? <EyeOff size={18} />
                                        : <Eye size={18} />
                                   }
                              </button>

                         </div>

                    </div>

               ))}


               {/* Success / Error Message */}
               {message && (

                    <p
                         role="status"
                         className={`rounded-lg p-3 text-sm ${messageType === "success"
                              ? "bg-green-50 text-green-700"
                              : "bg-red-50 text-red-700"
                              }`}
                    >
                         {message}
                    </p>

               )}


               {/* Submit Button */}
               <button
                    type="submit"
                    disabled={updating}
                    className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
               >

                    <Save size={18} />

                    {updating ? "Updating Password..." : "Update Password"}

               </button>

          </form>

     );

}



// ==========================================
// NOTIFICATION SETTINGS COMPONENT
// ==========================================

function NotificationSettings() {

     const [notifications, setNotifications] = useState({
          email: true,
          sms: true,
          transactions: true,
          promotional: false,
     });


     const notificationOptions = [

          {
               id: "email",
               title: "Email Notifications",
               description: "Receive account updates through email.",
          },

          {
               id: "sms",
               title: "SMS Notifications",
               description: "Receive important updates through SMS.",
          },

          {
               id: "transactions",
               title: "Transaction Alerts",
               description: "Get notified whenever a transaction occurs.",
          },

          {
               id: "promotional",
               title: "Promotional Updates",
               description: "Receive offers and product announcements.",
          },

     ];


     const handleToggle = (id) => {

          setNotifications((previous) => ({
               ...previous,
               [id]: !previous[id],
          }));

     };


     return (

          <div>

               <h2 className="text-lg font-bold text-slate-800">
                    Notification Settings
               </h2>

               <p className="mt-1 text-sm text-slate-500">
                    Manage how you receive banking notifications.
               </p>


               <div className="mt-6">

                    {notificationOptions.map((item) => (

                         <div
                              key={item.id}
                              className="flex items-center justify-between gap-4 border-b border-slate-100 py-5 last:border-0"
                         >

                              <div>

                                   <h3 className="text-sm font-semibold text-slate-700">
                                        {item.title}
                                   </h3>

                                   <p className="mt-1 text-sm text-slate-500">
                                        {item.description}
                                   </p>

                              </div>


                              <button
                                   type="button"
                                   role="switch"
                                   aria-checked={notifications[item.id]}
                                   aria-label={item.title}
                                   onClick={() => handleToggle(item.id)}
                                   className={`relative h-6 w-11 shrink-0 rounded-full transition ${notifications[item.id]
                                        ? "bg-blue-600"
                                        : "bg-slate-300"
                                        }`}
                              >

                                   <span
                                        className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${notifications[item.id]
                                             ? "left-6"
                                             : "left-1"
                                             }`}
                                   />

                              </button>

                         </div>

                    ))}

               </div>

          </div>

     );

}


// ==========================================
// PRIVACY SETTINGS COMPONENT
// ==========================================

function PrivacySettings() {

     const [privacy, setPrivacy] = useState({
          loginAlerts: true,
          trustedDevice: false,
          profileVisibility: false,
     });


     const privacyOptions = [

          {
               id: "loginAlerts",
               title: "Login Activity Alerts",
               description: "Get notified about new account logins.",
          },

          {
               id: "trustedDevice",
               title: "Remember This Device",
               description: "Allow this device to remain trusted.",
          },

          {
               id: "profileVisibility",
               title: "Profile Information Visibility",
               description: "Manage visibility of your profile information.",
          },

     ];


     return (

          <div>

               <h2 className="text-lg font-bold text-slate-800">
                    Privacy Settings
               </h2>

               <p className="mt-1 text-sm text-slate-500">
                    Manage your account privacy preferences.
               </p>


               <div className="mt-6">

                    {privacyOptions.map((item) => (

                         <div
                              key={item.id}
                              className="flex items-center justify-between gap-4 border-b border-slate-100 py-5 last:border-0"
                         >

                              <div>

                                   <h3 className="text-sm font-semibold text-slate-700">
                                        {item.title}
                                   </h3>

                                   <p className="mt-1 text-sm text-slate-500">
                                        {item.description}
                                   </p>

                              </div>


                              <button
                                   type="button"
                                   role="switch"
                                   aria-checked={privacy[item.id]}
                                   aria-label={item.title}
                                   onClick={() => {
                                        setPrivacy((previous) => ({
                                             ...previous,
                                             [item.id]: !previous[item.id],
                                        }));
                                   }}
                                   className={`relative h-6 w-11 shrink-0 rounded-full transition ${privacy[item.id] ? "bg-blue-600" : "bg-slate-300"
                                        }`}
                              >

                                   <span
                                        className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${privacy[item.id] ? "left-6" : "left-1"
                                             }`}
                                   />

                              </button>

                         </div>

                    ))}

               </div>

          </div>

     );

}


// ==========================================
// LANGUAGE SETTINGS COMPONENT
// ==========================================

function LanguageSettings() {

     const [language, setLanguage] = useState("en");

     const [saved, setSaved] = useState(false);


     const handleLanguageChange = (event) => {
          setLanguage(event.target.value);
          setSaved(false);
     };


     return (

          <div>

               <h2 className="text-lg font-bold text-slate-800">
                    Language Settings
               </h2>

               <p className="mt-1 text-sm text-slate-500">
                    Select your preferred application language.
               </p>


               <div className="mt-6 flex flex-col gap-3">

                    <label
                         htmlFor="language"
                         className="text-sm font-medium text-slate-600"
                    >
                         Select Language
                    </label>


                    <select
                         id="language"
                         value={language}
                         onChange={handleLanguageChange}
                         className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                    >

                         <option value="en">English</option>
                         <option value="hi">Hindi</option>
                         <option value="mr">Marathi</option>

                    </select>


                    <button
                         type="button"
                         onClick={() => {
                              // Language preference API integration here.
                              setSaved(true);
                         }}
                         className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
                    >

                         <Save size={18} />

                         Save Language

                    </button>


                    {saved && (
                         <p role="status" className="text-sm text-green-600">
                              Language preference saved locally.
                         </p>
                    )}

               </div>

          </div>

     );

}


export default ProfileSettingsPage;
