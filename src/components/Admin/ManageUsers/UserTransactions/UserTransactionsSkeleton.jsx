
const UserTransactionsSkeleton = () => {
     return (
          <div className="flex flex-col gap-5 animate-pulse">
               <div className="h-6 w-48 rounded bg-gray-200" />

               <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    {[1, 2, 3].map((item) => (
                         <div
                              key={item}
                              className="rounded-2xl border border-gray-100 bg-white p-5"
                         >
                              <div className="h-3 w-24 rounded bg-gray-200" />
                              <div className="mt-4 h-7 w-16 rounded bg-gray-200" />
                         </div>
                    ))}
               </div>

               <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white">
                    <div className="h-12 bg-gray-100" />

                    {[1, 2, 3, 4, 5].map((item) => (
                         <div
                              key={item}
                              className="flex items-center gap-5 border-t border-gray-100 px-5 py-5"
                         >
                              <div className="h-10 w-10 rounded-xl bg-gray-200" />

                              <div className="flex-1 space-y-2">
                                   <div className="h-3 w-32 rounded bg-gray-200" />
                                   <div className="h-3 w-24 rounded bg-gray-100" />
                              </div>

                              <div className="h-5 w-20 rounded bg-gray-200" />
                         </div>
                    ))}
               </div>
          </div>
     );
};

export default UserTransactionsSkeleton;
