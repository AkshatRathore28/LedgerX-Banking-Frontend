import React, { useState } from "react";
import { ShieldCheck, Eye, EyeOff, LockKeyhole } from "lucide-react";
import { changeAdminPassword } from "../settingsService";

const SecuritySettings = () => {
     const [form, setForm] = useState({
          currentPassword: "",
          newPassword: "",
          confirmPassword: "",
     });

     const [visible, setVisible] = useState({
          currentPassword: false,
          newPassword: false,
          confirmPassword: false,
     });

     const [loading, setLoading] = useState(false);
     const [message, setMessage] = useState("");
     const [error, setError] = useState("");

     const handleChange = (e) => {
          setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
     };

     const toggleVisibility = (field) => {
          setVisible((prev) => ({ ...prev, [field]: !prev[field] }));
     };

     const handleSubmit = async (e) => {
          e.preventDefault();
          setMessage("");
          setError("");

          if (form.newPassword !== form.confirmPassword) {
               setError("New password and confirm password do not match.");
               return;
          }

          if (form.currentPassword === form.newPassword) {
               setError("New password must be different from current password.");
               return;
          }

          try {
               setLoading(true);

               const response = await changeAdminPassword(form);

               setMessage(response.data?.message || "Password changed successfully.");
               setForm({
                    currentPassword: "",
                    newPassword: "",
                    confirmPassword: "",
               });
          } catch (err) {
               setError(
                    err.response?.data?.message ||
                    "Unable to change password. Please try again."
               );
          } finally {
               setLoading(false);
          }
     };

     const fields = [
          {
               name: "currentPassword",
               label: "Current Password",
               placeholder: "Enter current password",
          },
          {
               name: "newPassword",
               label: "New Password",
               placeholder: "Enter new password",
          },
          {
               name: "confirmPassword",
               label: "Confirm New Password",
               placeholder: "Re-enter new password",
          },
     ];

     return (
          <div className="space-y-6">
               <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-6 flex items-center gap-3">
                         <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                              <LockKeyhole size={22} />
                         </div>
                         <div>
                              <h2 className="text-lg font-bold text-slate-800">
                                   Password & Security
                              </h2>
                              <p className="text-sm text-slate-500">
                                   Keep your administrator account secure.
                              </p>
                         </div>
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

                    <form onSubmit={handleSubmit} className="max-w-xl space-y-5">
                         {fields.map((field) => (
                              <div key={field.name}>
                                   <label className="mb-2 block text-sm font-medium text-slate-700">
                                        {field.label}
                                   </label>

                                   <div className="relative">
                                        <input
                                             type={visible[field.name] ? "text" : "password"}
                                             name={field.name}
                                             value={form[field.name]}
                                             onChange={handleChange}
                                             required
                                             autoComplete="new-password"
                                             placeholder={field.placeholder}
                                             className="w-full rounded-xl border border-slate-200 px-4 py-3 pr-12 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                                        />

                                        <button
                                             type="button"
                                             onClick={() => toggleVisibility(field.name)}
                                             className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                                             aria-label="Toggle password visibility"
                                        >
                                             {visible[field.name] ? (
                                                  <EyeOff size={18} />
                                             ) : (
                                                  <Eye size={18} />
                                             )}
                                        </button>
                                   </div>
                              </div>
                         ))}

                         <div className="rounded-xl bg-blue-50 p-4 text-sm text-blue-700">
                              <p className="mb-2 flex items-center gap-2 font-semibold">
                                   <ShieldCheck size={17} /> Security recommendation
                              </p>
                              <p>
                                   Use a unique password that is difficult to guess. Avoid reusing
                                   passwords from other websites.
                              </p>
                         </div>

                         <button
                              type="submit"
                              disabled={loading}
                              className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-60"
                         >
                              {loading ? "Updating Password..." : "Update Password"}
                         </button>
                    </form>
               </div>
          </div>
     );
};

export default SecuritySettings;