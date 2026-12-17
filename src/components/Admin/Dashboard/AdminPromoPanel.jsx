
import React from "react";

const features = [
     {
          title: "Manage",
          description: "Efficiently manage users and accounts.",
          icon: "ri-user-settings-line",
          color: "text-blue-600",
          bg: "bg-blue-100",
     },
     {
          title: "Monitor",
          description: "Track transactions and banking activities.",
          icon: "ri-line-chart-line",
          color: "text-green-600",
          bg: "bg-green-100",
     },
     {
          title: "Secure",
          description: "Maintain security and protect customer data.",
          icon: "ri-shield-check-line",
          color: "text-purple-600",
          bg: "bg-purple-100",
     },
];

const AdminPromoPanel = () => {
     return (
          <section className="bg-gradient-to-r from-[#e8efff]
      via-[#f2f6ff] to-[#eaf3ff]
      border border-[#dce7ff] rounded-2xl
      p-6 md:p-8 mb-7">

               <div className="text-center mb-7">
                    <h2 className="text-xl md:text-2xl font-bold text-[#102752]">
                         Powerful Banking Administration
                    </h2>

                    <p className="text-sm text-[#64748b] mt-2">
                         Everything you need to manage LedgerX Banking efficiently.
                    </p>
               </div>

               <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">

                    {features.map((feature) => (
                         <div
                              key={feature.title}
                              className="bg-white/80 rounded-xl p-5
              border border-white text-center
              hover:shadow-md transition"
                         >
                              <div className={`w-12 h-12 mx-auto rounded-xl
              flex items-center justify-center
              ${feature.bg} ${feature.color}`}>
                                   <i className={`${feature.icon} text-2xl`} />
                              </div>

                              <h3 className="font-bold text-[#102752] mt-4">
                                   {feature.title}
                              </h3>

                              <p className="text-sm text-[#64748b] mt-2">
                                   {feature.description}
                              </p>
                         </div>
                    ))}

               </div>
          </section>
     );
};

export default AdminPromoPanel;
