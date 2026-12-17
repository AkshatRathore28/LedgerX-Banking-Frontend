
import { Search, Filter, RotateCcw } from "lucide-react";

const LedgerFilters = ({
     filters,
     setFilters,
     onApply,
     onReset
}) => {
     const handleChange = (e) => {
          const { name, value } = e.target;

          setFilters((prev) => ({
               ...prev,
               [name]: value
          }));
     };

     return (
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
               <div className="flex items-center gap-2 mb-4">
                    <Filter size={19} className="text-blue-600" />
                    <h3 className="font-semibold text-slate-800">
                         Filter Ledger Entries
                    </h3>
               </div>

               <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
                    <div className="xl:col-span-2">
                         <label className="block text-sm font-medium text-slate-600 mb-2">
                              Search
                         </label>

                         <div className="relative">
                              <Search
                                   size={18}
                                   className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                              />

                              <input
                                   type="text"
                                   name="search"
                                   value={filters.search}
                                   onChange={handleChange}
                                   placeholder="Account number, holder or ID"
                                   className="w-full pl-10 pr-3 py-2.5 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400"
                              />
                         </div>
                    </div>

                    <div>
                         <label className="block text-sm font-medium text-slate-600 mb-2">
                              Entry Type
                         </label>

                         <select
                              name="type"
                              value={filters.type}
                              onChange={handleChange}
                              className="w-full px-3 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-400"
                         >
                              <option value="ALL">All Entries</option>
                              <option value="CREDIT">Credit</option>
                              <option value="DEBIT">Debit</option>
                         </select>
                    </div>

                    <div>
                         <label className="block text-sm font-medium text-slate-600 mb-2">
                              From Date
                         </label>

                         <input
                              type="date"
                              name="fromDate"
                              value={filters.fromDate}
                              onChange={handleChange}
                              className="w-full px-3 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-400"
                         />
                    </div>

                    <div>
                         <label className="block text-sm font-medium text-slate-600 mb-2">
                              To Date
                         </label>

                         <input
                              type="date"
                              name="toDate"
                              value={filters.toDate}
                              onChange={handleChange}
                              className="w-full px-3 py-2.5 border border-slate-200 rounded-xl outline-none focus:border-blue-400"
                         />
                    </div>
               </div>

               <div className="flex flex-wrap justify-end gap-3 mt-5">
                    <button
                         type="button"
                         onClick={onReset}
                         className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 text-slate-600 hover:bg-slate-50"
                    >
                         <RotateCcw size={16} />
                         Reset
                    </button>

                    <button
                         type="button"
                         onClick={onApply}
                         className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-medium hover:bg-blue-700"
                    >
                         Apply Filters
                    </button>
               </div>
          </div>
     );
};

export default LedgerFilters;
