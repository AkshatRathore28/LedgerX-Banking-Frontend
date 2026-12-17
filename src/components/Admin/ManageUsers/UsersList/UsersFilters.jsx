// Search input aur status filter.

import { Search, SlidersHorizontal, X } from "lucide-react";
import { USER_FILTER_OPTIONS } from "./usersList.config";

const UsersFilters = ({
     search,
     setSearch,
     status,
     setStatus,
}) => {
     const clearFilters = () => {
          setSearch("");
          setStatus("ALL");
     };

     const hasActiveFilters = search || status !== "ALL";

     return (
          <div className="flex flex-col gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">

               {/* Search */}
               <div className="relative w-full sm:max-w-md">
                    <Search
                         size={19}
                         className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                    />

                    <input
                         type="text"
                         value={search}
                         onChange={(event) => setSearch(event.target.value)}
                         placeholder="Search by name, email or mobile..."
                         className="w-full rounded-lg border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-10 text-sm text-slate-700 outline-none transition focus:border-blue-400 focus:bg-white focus:ring-2 focus:ring-blue-100"
                    />

                    {search && (
                         <button
                              type="button"
                              onClick={() => setSearch("")}
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                              aria-label="Clear search"
                         >
                              <X size={17} />
                         </button>
                    )}
               </div>

               {/* Status Filter */}
               <div className="flex flex-wrap items-center gap-3">
                    <div className="flex items-center gap-2 text-sm text-slate-500">
                         <SlidersHorizontal size={17} />
                         <span>Filter:</span>
                    </div>

                    <select
                         value={status}
                         onChange={(event) => setStatus(event.target.value)}
                         className="min-w-36 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                    >
                         {USER_FILTER_OPTIONS.map((option) => (
                              <option
                                   key={option.value}
                                   value={option.value}
                              >
                                   {option.label}
                              </option>
                         ))}
                    </select>

                    {hasActiveFilters && (
                         <button
                              type="button"
                              onClick={clearFilters}
                              className="text-sm font-medium text-blue-600 hover:text-blue-700"
                         >
                              Clear filters
                         </button>
                    )}
               </div>
          </div>
     );
};

export default UsersFilters;