
import { Mail, Phone, ShieldCheck } from "lucide-react";

const VerificationBadge = ({ verified }) => (
     <span
          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium ${verified
                    ? "bg-green-50 text-green-700"
                    : "bg-amber-50 text-amber-700"
               }`}
     >
          <ShieldCheck size={13} />
          {verified ? "Verified" : "Not Verified"}
     </span>
);

const UserContact = ({ user }) => {
     const emailVerified = Boolean(
          user.isEmailVerified ?? user.emailVerified
     );

     const mobileVerified = Boolean(
          user.isMobileVerified ?? user.mobileVerified
     );

     return (
          <section className="rounded-xl border border-gray-200 bg-white p-5 sm:p-6">
               <h3 className="mb-5 text-sm font-semibold text-gray-800">
                    Contact Information
               </h3>

               <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="min-w-0">
                         <div className="mb-2 flex items-center gap-2 text-gray-500">
                              <Mail size={17} />
                              <span className="text-xs font-medium">Email Address</span>
                         </div>

                         <p className="mb-3 break-all text-sm font-medium text-gray-800">
                              {user.email || "Not available"}
                         </p>

                         <VerificationBadge verified={emailVerified} />
                    </div>

                    <div className="min-w-0">
                         <div className="mb-2 flex items-center gap-2 text-gray-500">
                              <Phone size={17} />
                              <span className="text-xs font-medium">Mobile Number</span>
                         </div>

                         <p className="mb-3 text-sm font-medium text-gray-800">
                              {user.mobileNumber ||
                                   user.mobile ||
                                   "Not available"}
                         </p>

                         <VerificationBadge verified={mobileVerified} />
                    </div>
               </div>
          </section>
     );
};

export default UserContact;
