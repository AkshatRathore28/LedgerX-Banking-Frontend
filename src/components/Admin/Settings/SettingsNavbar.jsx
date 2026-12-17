import React from "react";
import { ShieldCheck } from "lucide-react";

const SettingsNavbar = () => {
     return (
          <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-slate-200 bg-white px-5 sm:px-8">
               <div>
                    <p className="text-sm font-semibold text-slate-700">
                         LedgerX Banking
                    </p>
                    <p className="text-xs text-slate-400">Administrator Panel</p>
               </div>

               <div className="flex items-center gap-3">
                    <div className="hidden text-right sm:block">
                         <p className="text-sm font-semibold text-slate-700">
                              Administrator
                         </p>
                         <p className="text-xs text-slate-500">System Administrator</p>
                    </div>

                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-50 text-blue-600">
                         <ShieldCheck size={21} />
                    </div>
               </div>
          </header>
     );
};

export default SettingsNavbar;