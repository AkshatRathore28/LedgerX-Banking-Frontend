
import React from "react";

const WelcomeSection = () => {
     const currentDate = new Date().toLocaleDateString("en-GB", {
          weekday: "short",
          day: "2-digit",
          month: "short",
          year: "numeric",
     });

     return (
          <section className="relative overflow-hidden flex flex-col md:flex-row
      md:items-center md:justify-between gap-4 mb-6
      rounded-2xl bg-gradient-to-r from-[#e8efff] to-[#f5f8ff]
      px-5 py-6">

               {/* Welcome Content */}
               <div className="relative z-10">
                    <h1 className="text-3xl md:text-4xl font-bold
          text-[#102752] tracking-tight">
                         Welcome, Admin!
                    </h1>

                    <p className="text-[#53658f] mt-2 text-sm md:text-base">
                         Here's what's happening with your banking system today.
                    </p>
               </div>

               {/* Date */}
               <div className="relative z-10 flex items-center gap-3
        bg-white/80 border border-[#d5e0ff]
        rounded-xl px-4 py-3 w-fit">

                    <i className="ri-calendar-line text-xl text-[#53658f]" />

                    <span className="text-sm font-medium text-[#102752]">
                         {currentDate}
                    </span>
               </div>

               {/* Decorative Banking Icon */}
               <i className="ri-bank-line absolute right-8 -bottom-7
        text-[130px] text-blue-200/40 pointer-events-none" />

          </section>
     );
};

export default WelcomeSection;
