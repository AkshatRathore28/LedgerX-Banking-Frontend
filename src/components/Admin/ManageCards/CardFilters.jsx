
import React from "react";
import { Search, RotateCcw } from "lucide-react";

const CardFilters = ({
     filters,
     onChange,
     onSearch,
     onReset,
}) => {
     const update = (key, value) => {
          onChange((previous) => ({
               ...previous,
               [key]: value,
          }));
     };

     return (
          <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
               <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
                    <div className="relative">
                         <Search
                              size={18}
                              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                         />
                         <input
                              type="text"
                              value={filters.search}
                              onChange={(e) => update("search", e.target.value)}
                              onKeyDown={(e) => e.key === "Enter" && onSearch()}
                              placeholder="Search cardholder..."
                              className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                         />
                    </div>

                    <select
                         value={filters.status}
                         onChange={(e) => update("status", e.target.value)}
                         className="rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-blue-400"
                    >
                         <option value="ALL">All Statuses</option>
                         <option value="REQUESTED">Requested</option>
                         <option value="APPROVED">Approved</option>
                         <option value="REJECTED">Rejected</option>
                         <option value="ACTIVE">Active</option>
                         <option value="FROZEN">Frozen</option>
                         <option value="BLOCKED">Blocked</option>
                         <option value="CLOSED">Closed</option>
                    </select>

                    <select
                         value={filters.cardType}
                         onChange={(e) => update("cardType", e.target.value)}
                         className="rounded-xl border border-gray-200 px-3 py-3 text-sm outline-none focus:border-blue-400"
                    >
                         <option value="ALL">All Card Types</option>
                         <option value="DEBIT">Debit</option>
                         <option value="CREDIT">Credit</option>
                    </select>

                    <div className="flex gap-2">
                         <button
                              onClick={onSearch}
                              className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                         >
                              <Search size={16} />
                              Search
                         </button>

                         <button
                              onClick={onReset}
                              title="Reset filters"
                              className="rounded-xl border border-gray-200 px-3 text-gray-600 transition hover:bg-gray-50"
                         >
                              <RotateCcw size={17} />
                         </button>
                    </div>
               </div>
          </div>
     );
};

export default CardFilters;
