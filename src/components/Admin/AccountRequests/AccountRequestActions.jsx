import { CheckCircle2, XCircle, ShieldCheck } from "lucide-react";

const AccountRequestActions = ({
     request,
     loading,
     onReview,
}) => {
     if (!request || request.status !== "PENDING") {
          return null;
     }

     return (
          <div className="rounded-2xl border border-[#dce5ff] bg-white p-5 shadow-sm">
               <div className="mb-4 flex items-center gap-2">
                    <ShieldCheck size={19} className="text-[#3155a6]" />

                    <h3 className="font-bold text-[#102752]">
                         Review Application
                    </h3>
               </div>

               <p className="mb-5 text-sm leading-6 text-[#71809f]">
                    Review the customer information before making a decision.
                    Once approved, the account will be created and activated.
               </p>

               <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <button
                         type="button"
                         onClick={() => onReview("APPROVE")}
                         disabled={loading}
                         className="flex items-center justify-center gap-2 rounded-xl bg-green-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                         <CheckCircle2 size={17} />

                         {loading ? "Processing..." : "Approve Request"}
                    </button>

                    <button
                         type="button"
                         onClick={() => onReview("REJECT")}
                         disabled={loading}
                         className="flex items-center justify-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                         <XCircle size={17} />

                         {loading ? "Processing..." : "Reject Request"}
                    </button>
               </div>
          </div>
     );
};

export default AccountRequestActions;