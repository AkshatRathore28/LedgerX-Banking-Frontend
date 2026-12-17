
import { ChevronLeft, ChevronRight } from "lucide-react";

const LedgerPagination = ({
     pagination,
     onPageChange
}) => {
     const {
          total = 0,
          page = 1,
          limit = 10,
          totalPages = 0
     } = pagination || {};

     if (total === 0) return null;

     const start = (page - 1) * limit + 1;
     const end = Math.min(page * limit, total);

     return (
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 bg-white border border-slate-200 rounded-2xl p-4">
               <p className="text-sm text-slate-500">
                    Showing <span className="font-semibold text-slate-800">{start}</span>
                    {" "}to{" "}
                    <span className="font-semibold text-slate-800">{end}</span>
                    {" "}of{" "}
                    <span className="font-semibold text-slate-800">{total}</span>
                    {" "}entries
               </p>

               <div className="flex items-center gap-2">
                    <button
                         disabled={page <= 1}
                         onClick={() => onPageChange(page - 1)}
                         className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                         <ChevronLeft size={18} />
                    </button>

                    <span className="text-sm font-medium text-slate-700 px-3">
                         Page {page} of {totalPages}
                    </span>

                    <button
                         disabled={page >= totalPages}
                         onClick={() => onPageChange(page + 1)}
                         className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
                    >
                         <ChevronRight size={18} />
                    </button>
               </div>
          </div>
     );
};

export default LedgerPagination;
