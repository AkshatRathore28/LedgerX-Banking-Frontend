// Data load hone tak skeleton.

const UsersListSkeleton = ({ rows = 5 }) => {
     return (
          <div className="w-full animate-pulse overflow-hidden">

               {/* Desktop Skeleton */}
               <div className="hidden min-w-[850px] md:block">

                    <div className="flex gap-8 border-b border-slate-100 bg-slate-50 px-5 py-5">
                         {[160, 150, 110, 130, 100].map((width, index) => (
                              <div
                                   key={index}
                                   className="h-3 rounded bg-slate-200"
                                   style={{ width }}
                              />
                         ))}
                    </div>

                    {Array.from({ length: rows }).map((_, index) => (
                         <div
                              key={index}
                              className="flex items-center gap-8 border-b border-slate-100 px-5 py-5"
                         >
                              <div className="flex w-[160px] items-center gap-3">
                                   <div className="h-10 w-10 rounded-full bg-slate-200" />

                                   <div className="flex-1 space-y-2">
                                        <div className="h-3 w-24 rounded bg-slate-200" />
                                        <div className="h-2.5 w-16 rounded bg-slate-100" />
                                   </div>
                              </div>

                              <div className="w-[150px] space-y-2">
                                   <div className="h-3 w-32 rounded bg-slate-200" />
                                   <div className="h-2.5 w-24 rounded bg-slate-100" />
                              </div>

                              <div className="w-[110px]">
                                   <div className="h-6 w-20 rounded-full bg-slate-200" />
                              </div>

                              <div className="w-[130px]">
                                   <div className="h-3 w-20 rounded bg-slate-200" />
                              </div>

                              <div className="w-[100px]">
                                   <div className="h-3 w-20 rounded bg-slate-200" />
                              </div>
                         </div>
                    ))}
               </div>

               {/* Mobile Skeleton */}
               <div className="space-y-4 p-4 md:hidden">
                    {Array.from({ length: rows }).map((_, index) => (
                         <div
                              key={index}
                              className="space-y-3 rounded-xl border border-slate-100 p-4"
                         >
                              <div className="flex items-center gap-3">
                                   <div className="h-10 w-10 rounded-full bg-slate-200" />

                                   <div className="flex-1 space-y-2">
                                        <div className="h-3 w-32 rounded bg-slate-200" />
                                        <div className="h-2.5 w-24 rounded bg-slate-100" />
                                   </div>
                              </div>

                              <div className="h-3 w-48 rounded bg-slate-200" />
                              <div className="h-3 w-32 rounded bg-slate-100" />
                              <div className="h-6 w-20 rounded-full bg-slate-200" />
                         </div>
                    ))}
               </div>

          </div>
     );
};

export default UsersListSkeleton;