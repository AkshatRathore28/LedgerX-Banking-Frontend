import React, { useState } from "react";
import { Palette, Sun, Moon, CalendarDays } from "lucide-react";

const AppearanceSettings = () => {
     const [theme, setTheme] = useState("light");
     const [dateFormat, setDateFormat] = useState("DD/MM/YYYY");
     const [compactMode, setCompactMode] = useState(false);

     return (
          <div className="space-y-6">
               <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-6 flex items-center gap-3">
                         <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                              <Palette size={22} />
                         </div>
                         <div>
                              <h2 className="text-lg font-bold text-slate-800">
                                   Appearance Preferences
                              </h2>
                              <p className="text-sm text-slate-500">
                                   Customize your admin panel display preferences.
                              </p>
                         </div>
                    </div>

                    <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-700">
                         These options are currently UI-only. They do not change the global
                         application theme or persist after refresh.
                    </div>

                    <div className="space-y-6">
                         <div>
                              <h3 className="mb-3 text-sm font-semibold text-slate-800">
                                   Theme Preference
                              </h3>

                              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                   <button
                                        type="button"
                                        onClick={() => setTheme("light")}
                                        className={`flex items-center gap-3 rounded-xl border p-4 text-left ${theme === "light"
                                                  ? "border-blue-500 bg-blue-50"
                                                  : "border-slate-200"
                                             }`}
                                   >
                                        <Sun className="text-amber-500" size={22} />
                                        <div>
                                             <p className="text-sm font-semibold text-slate-800">Light</p>
                                             <p className="text-xs text-slate-500">Light appearance</p>
                                        </div>
                                   </button>

                                   <button
                                        type="button"
                                        onClick={() => setTheme("dark")}
                                        className={`flex items-center gap-3 rounded-xl border p-4 text-left ${theme === "dark"
                                                  ? "border-blue-500 bg-blue-50"
                                                  : "border-slate-200"
                                             }`}
                                   >
                                        <Moon className="text-indigo-500" size={22} />
                                        <div>
                                             <p className="text-sm font-semibold text-slate-800">Dark</p>
                                             <p className="text-xs text-slate-500">Dark appearance</p>
                                        </div>
                                   </button>
                              </div>
                         </div>

                         <div className="border-t border-slate-100 pt-5">
                              <label className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-800">
                                   <CalendarDays size={18} className="text-blue-600" />
                                   Date Format
                              </label>

                              <select
                                   value={dateFormat}
                                   onChange={(e) => setDateFormat(e.target.value)}
                                   className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 sm:max-w-sm"
                              >
                                   <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                                   <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                                   <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                              </select>
                         </div>

                         <div className="flex items-center justify-between gap-4 border-t border-slate-100 pt-5">
                              <div>
                                   <p className="text-sm font-semibold text-slate-800">
                                        Compact Display
                                   </p>
                                   <p className="mt-1 text-xs text-slate-500">
                                        Prefer a more compact interface.
                                   </p>
                              </div>

                              <button
                                   type="button"
                                   role="switch"
                                   aria-checked={compactMode}
                                   onClick={() => setCompactMode((prev) => !prev)}
                                   className={`relative h-6 w-11 rounded-full transition ${compactMode ? "bg-blue-600" : "bg-slate-300"
                                        }`}
                              >
                                   <span
                                        className={`absolute top-1 h-4 w-4 rounded-full bg-white transition ${compactMode ? "left-6" : "left-1"
                                             }`}
                                   />
                              </button>
                         </div>
                    </div>

                    <div className="mt-6 rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
                         Current selection: <strong>{theme}</strong> theme,{" "}
                         <strong>{dateFormat}</strong> date format,{" "}
                         <strong>{compactMode ? "Compact" : "Standard"}</strong> display.
                    </div>
               </div>
          </div>
     );
};

export default AppearanceSettings;