
import { Search, RotateCcw, SlidersHorizontal } from "lucide-react";

function AccountsFilters({
     search,
     accountType,
     status,
     onSearchChange,
     onAccountTypeChange,
     onStatusChange,
     onReset,
}) {
     return (
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
               <div className="mb-4 flex items-center gap-2">
                    <SlidersHorizontal size={18} className="text-blue-600" />

                    <h3 className="font-semibold text-gray-800">
                         Search & Filters
                    </h3>
               </div>

               <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-[1fr_190px_190px_auto]">
                    {/* Search */}
                    <div className="relative">
                         <Search
                              size={18}
                              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                         />

                         <input
                              type="text"
                              value={search}
                              onChange={(e) => onSearchChange(e.target.value)}
                              placeholder="Search name, email or account number..."
                              className="w-full rounded-xl border border-gray-200 py-2.5 pl-10 pr-3 text-sm outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                         />
                    </div>

                    {/* Account Type */}
                    <select
                         value={accountType}
                         onChange={(e) => onAccountTypeChange(e.target.value)}
                         className="rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                    >
                         <option value="ALL">All Account Types</option>
                         <option value="SAVING">Saving</option>
                         <option value="CURRENT">Current</option>
                    </select>

                    {/* Account Status */}
                    <select
                         value={status}
                         onChange={(e) => onStatusChange(e.target.value)}
                         className="rounded-xl border border-gray-200 bg-white px-3 py-2.5 text-sm text-gray-700 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                    >
                         <option value="ALL">All Statuses</option>
                         <option value="PENDING">Pending</option>
                         <option value="ACTIVE">Active</option>
                         <option value="DEBIT_RESTRICTED">Debit Restricted</option>
                         <option value="BLOCKED">Blocked</option>
                         <option value="REJECTED">Rejected</option>
                         <option value="CLOSED">Closed</option>
                    </select>

                    {/* Reset */}
                    <button
                         type="button"
                         onClick={onReset}
                         className="inline-flex items-center justify-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700"
                    >
                         <RotateCcw size={15} />
                         Reset
                    </button>
               </div>
          </div>
     );
}

export default AccountsFilters;
