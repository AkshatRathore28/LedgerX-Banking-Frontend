import {
     UserRound,
     Mail,
     Phone,
     CalendarDays,
     CreditCard,
     FileText,
} from "lucide-react";

const AccountRequestDetails = ({ request }) => {
     const formatDate = (date) => {
          if (!date) return "N/A";

          return new Date(date).toLocaleString("en-IN", {
               day: "2-digit",
               month: "long",
               year: "numeric",
               hour: "2-digit",
               minute: "2-digit",
          });
     };

     const DetailItem = ({ icon: Icon, label, value }) => (
          <div className="flex items-start gap-3">
               <div className="rounded-lg bg-[#eef3ff] p-2 text-[#3155a6]">
                    <Icon size={17} />
               </div>

               <div className="min-w-0">
                    <p className="text-xs text-[#8a98b5]">{label}</p>

                    <p className="mt-1 break-words text-sm font-semibold text-[#102752]">
                         {value || "N/A"}
                    </p>
               </div>
          </div>
     );

     if (!request) {
          return (
               <div className="flex min-h-[300px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#cbd7f0] bg-white p-6 text-center">
                    <div className="rounded-2xl bg-[#eef3ff] p-4 text-[#3155a6]">
                         <FileText size={30} />
                    </div>

                    <h3 className="mt-4 font-bold text-[#102752]">
                         No Application Selected
                    </h3>

                    <p className="mt-2 max-w-xs text-sm text-[#8a98b5]">
                         Select an account request from the table to view its complete details.
                    </p>
               </div>
          );
     }

     return (
          <div className="overflow-hidden rounded-2xl border border-[#dce5ff] bg-white shadow-sm">
               <div className="border-b border-[#edf1fa] px-5 py-4">
                    <h2 className="font-bold text-[#102752]">
                         Application Details
                    </h2>

                    <p className="mt-1 text-xs text-[#71809f]">
                         Customer and account application information.
                    </p>
               </div>

               <div className="p-5">
                    {/* Customer Profile */}
                    <div className="mb-6 flex items-center gap-3 rounded-xl bg-[#f8faff] p-4">
                         <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#dce7ff] text-lg font-bold text-[#3155a6]">
                              {(request.user?.name || "U")
                                   .charAt(0)
                                   .toUpperCase()}
                         </div>

                         <div className="min-w-0">
                              <h3 className="truncate font-bold text-[#102752]">
                                   {request.user?.name || "Unknown User"}
                              </h3>

                              <p className="truncate text-xs text-[#8a98b5]">
                                   Customer Application
                              </p>
                         </div>
                    </div>

                    {/* Customer Information */}
                    <h3 className="mb-4 text-sm font-bold text-[#53658f]">
                         Customer Information
                    </h3>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                         <DetailItem
                              icon={UserRound}
                              label="Full Name"
                              value={request.user?.name}
                         />

                         <DetailItem
                              icon={Mail}
                              label="Email Address"
                              value={request.user?.email}
                         />

                         <DetailItem
                              icon={Phone}
                              label="Mobile Number"
                              value={request.user?.mobile}
                         />
                    </div>

                    <div className="my-6 border-t border-[#edf1fa]" />

                    {/* Account Information */}
                    <h3 className="mb-4 text-sm font-bold text-[#53658f]">
                         Account Information
                    </h3>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                         <DetailItem
                              icon={CreditCard}
                              label="Account Type"
                              value={request.accountType}
                         />

                         <DetailItem
                              icon={FileText}
                              label="Application Status"
                              value={request.status}
                         />

                         <DetailItem
                              icon={CalendarDays}
                              label="Application Date"
                              value={formatDate(request.createdAt)}
                         />

                         <DetailItem
                              icon={CalendarDays}
                              label="Last Updated"
                              value={formatDate(request.updatedAt)}
                         />
                    </div>

                    <div className="mt-5 rounded-xl border border-[#dce5ff] bg-[#f8faff] p-4">
                         <p className="text-xs font-semibold text-[#71809f]">
                              Application ID
                         </p>

                         <p className="mt-2 break-all font-mono text-xs text-[#3155a6]">
                              {request._id}
                         </p>
                    </div>
               </div>
          </div>
     );
};

export default AccountRequestDetails;