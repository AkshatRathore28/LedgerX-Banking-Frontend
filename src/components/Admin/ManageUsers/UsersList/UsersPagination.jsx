// Previous/Next aur page numbers.

import {
     ChevronLeft,
     ChevronRight,
} from "lucide-react";

import { USER_PAGE_SIZE_OPTIONS } from "./usersList.config";

const UsersPagination = ({
     page,
     totalPages,
     total,
     limit,
     setPage,
     setLimit,
}) => {
     const safeTotalPages = Math.max(totalPages || 1, 1);

     const startItem = total === 0
          ? 0
          : (page - 1) * limit + 1;

     const endItem = Math.min(page * limit, total);

     const goToPage = (nextPage) => {
          if (nextPage < 1 || nextPage > safeTotalPages) {
               return;
          }

          setPage(nextPage);
     };

     return (
          <div className="flex flex-col gap-4 border-t border-slate-100 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">

               {/* Records Information */}
               <div className="text-sm text-slate-500">
                    Showing{" "}
                    <span className="font-semibold text-slate-700">
                         {startItem}-{endItem}
                    </span>{" "}
                    of{" "}
                    <span className="font-semibold text-slate-700">
                         {total}
                    </span>{" "}
                    customers
               </div>

               <div className="flex flex-wrap items-center gap-4">

                    {/* Page Size */}
                    <select
                         value={limit}
                         onChange={(event) => {
                              setLimit(Number(event.target.value));
                         }}
                         className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600 outline-none focus:border-blue-400"
                    >
                         {USER_PAGE_SIZE_OPTIONS.map((option) => (
                              <option
                                   key={option.value}
                                   value={option.value}
                              >
                                   {option.label}
                              </option>
                         ))}
                    </select>

                    {/* Pagination Buttons */}
                    <div className="flex items-center gap-2">

                         <button
                              type="button"
                              onClick={() => goToPage(page - 1)}
                              disabled={page <= 1}
                              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-blue-50 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
                              aria-label="Previous page"
                         >
                              <ChevronLeft size={18} />
                         </button>

                         <span className="min-w-20 text-center text-sm font-medium text-slate-700">
                              Page {page} of {safeTotalPages}
                         </span>

                         <button
                              type="button"
                              onClick={() => goToPage(page + 1)}
                              disabled={page >= safeTotalPages}
                              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:bg-blue-50 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
                              aria-label="Next page"
                         >
                              <ChevronRight size={18} />
                         </button>

                    </div>
               </div>
          </div>
     );
};

export default UsersPagination;