import { Search, Filter } from "lucide-react";

const AccountRequestFilters = ({
     status,
     search,
     onStatusChange,
     onSearchChange,
     totalRequests,
}) => {
     const statuses = [
          { label: "Pending", value: "PENDING" },
          { label: "Approved", value: "ACTIVE" },
          { label: "Rejected", value: "REJECTED" },
     ];

     return (
          <div className="rounded-2xl border border-[#dce5ff] bg-white p-5 shadow-sm">
               <div className="flex flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
                    {/* Status Filters */}
                    <div>
                         <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#53658f]">
                              <Filter size={16} />
                              Request Status
                         </div>

                         <div className="flex flex-wrap gap-2">
                              {statuses.map((item) => (
                                   <button
                                        key={item.value}
                                        onClick={() => onStatusChange(item.value)}
                                        className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${status === item.value
                                             ? "bg-[#3155a6] text-white shadow-sm"
                                             : "border border-[#dce5ff] bg-white text-[#53658f] hover:bg-[#f4f7fc]"
                                             }`}
                                   >
                                        {item.label}
                                   </button>
                              ))}
                         </div>
                    </div>

                    {/* Search */}
                    <div className="w-full xl:max-w-sm">
                         <label className="mb-2 block text-sm font-semibold text-[#53658f]">
                              Search Requests
                         </label>

                         <div className="flex items-center gap-2 rounded-xl border border-[#dce5ff] bg-[#f8faff] px-3">
                              <Search size={18} className="shrink-0 text-[#8a98b5]" />

                              <input
                                   type="text"
                                   value={search}
                                   onChange={(e) => onSearchChange(e.target.value)}
                                   placeholder="Search name, email, mobile..."
                                   className="w-full bg-transparent py-3 text-sm text-[#102752] outline-none placeholder:text-[#9aa6bd]"
                              />
                         </div>
                    </div>
               </div>

               <div className="mt-4 border-t border-[#edf1fa] pt-3 text-xs text-[#71809f]">
                    Showing {totalRequests} request(s) in this status
               </div>
          </div>
     );
};

export default AccountRequestFilters;