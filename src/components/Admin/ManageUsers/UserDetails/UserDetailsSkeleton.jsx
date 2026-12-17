
const UserDetailsSkeleton = () => {
     return (
          <div className="space-y-5 animate-pulse">
               <div className="rounded-xl border border-gray-200 bg-white p-6">
                    <div className="flex items-center gap-4">
                         <div className="h-16 w-16 rounded-full bg-gray-200" />

                         <div className="flex-1 space-y-3">
                              <div className="h-5 w-40 rounded bg-gray-200" />
                              <div className="h-3 w-56 rounded bg-gray-100" />
                         </div>
                    </div>
               </div>

               <div className="rounded-xl border border-gray-200 bg-white p-6">
                    <div className="mb-5 h-5 w-40 rounded bg-gray-200" />

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                         {[1, 2, 3, 4].map((item) => (
                              <div key={item} className="space-y-2">
                                   <div className="h-3 w-24 rounded bg-gray-100" />
                                   <div className="h-4 w-40 rounded bg-gray-200" />
                              </div>
                         ))}
                    </div>
               </div>

               <div className="rounded-xl border border-gray-200 bg-white p-6">
                    <div className="mb-5 h-5 w-40 rounded bg-gray-200" />
                    <div className="h-20 rounded-lg bg-gray-100" />
               </div>
          </div>
     );
};

export default UserDetailsSkeleton;
