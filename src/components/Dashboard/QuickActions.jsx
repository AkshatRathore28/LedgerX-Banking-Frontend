
import React from 'react'
import { Link } from 'react-router-dom'

const QuickActions = () => {

     const actions = [
          {
               title: "Transfer Money",
               icon: "ri-arrow-left-right-fill",
               path: "/transfer",
               color: "blue"
          },
          {
               title: "Bill Payment",
               icon: "ri-bill-fill",
               path: "/bill-payments",
               color: "indigo"
          },
          {
               title: "Mobile Recharge",
               icon: "ri-smartphone-line",
               path: "/bill-payments",
               color: "purple"
          },
          {
               title: "Fixed Deposit",
               icon: "ri-money-dollar-box-line",
               path: "/transfer",
               color: "green"
          }
     ]

     const colors = {
          blue: "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white",
          indigo: "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white",
          purple: "bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white",
          green: "bg-green-50 text-green-600 group-hover:bg-green-600 group-hover:text-white"
     }

     return (
          <div className="w-full h-full min-h-0 bg-white border border-gray-100 shadow-sm rounded-2xl p-4 flex flex-col">

               {/* Header */}
               <div className="mb-4">
                    <h1 className="font-bold text-lg text-gray-800">
                         Quick Actions
                    </h1>
                    <p className="text-sm text-gray-400">
                         Manage your banking activities
                    </p>
               </div>

               {/* Actions */}
               <div className="flex-1 min-h-0 grid grid-cols-2 grid-rows-2 gap-3">

                    {actions.map((action, index) => (
                         <Link
                              key={index}
                              to={action.path}
                              className="group min-w-0 rounded-xl border border-gray-100 
                              flex flex-col justify-center items-center gap-3 
                              hover:border-blue-200 hover:bg-blue-50/50 
                              hover:shadow-md transition-all duration-300"
                         >

                              {/* Icon */}
                              <div className={`p-4 rounded-2xl text-2xl transition-all duration-300 ${colors[action.color]}`}>
                                   <i className={action.icon}></i>
                              </div>

                              {/* Title */}
                              <h2 className="text-sm sm:text-base font-semibold text-gray-700 text-center group-hover:text-blue-600 transition-colors">
                                   {action.title}
                              </h2>

                         </Link>
                    ))}

               </div>
          </div>
     )
}

export default QuickActions
