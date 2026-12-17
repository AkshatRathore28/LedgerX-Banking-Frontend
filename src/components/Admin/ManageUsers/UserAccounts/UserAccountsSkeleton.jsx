const UserAccountsSkeleton = () => {
     return (
          <div className="bg-white border border-gray-200 rounded-xl p-5 animate-pulse">
               <div className="h-6 w-40 bg-gray-200 rounded mb-6" />

               <div className="space-y-4">
                    {[1, 2, 3, 4].map((item) => (
                         <div
                              key={item}
                              className="grid grid-cols-2 md:grid-cols-6 gap-4"
                         >
                              {[1, 2, 3, 4, 5, 6].map((cell) => (
                                   <div
                                        key={cell}
                                        className="h-5 bg-gray-100 rounded"
                                   />
                              ))}
                         </div>
                    ))}
               </div>
          </div>
     );
};

export default UserAccountsSkeleton;