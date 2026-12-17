
import React from 'react'
import { useNavigate } from 'react-router-dom';
const AccountsBalance = (props) => {

     const userAccounts = props.userAccounts;
     const accountDetails = props.accountDetails;
     const navigate = useNavigate();
     console.log("User Accounts:", userAccounts);
     console.log("Account Details:", accountDetails);

     // Calculate Total Balance
     const totalBalance = accountDetails.reduce((total, e) => {
          return total + Number(e.balance || 0);
     }, 0);

     return (

          <div
               id="AccountsDetailContainer"
               className="w-full flex gap-5 p-5 items-stretch overflow-x-auto overflow-y-hidden"
          >
               {accountDetails.length < 1 ? (

                    /* No Account - Create Account Button */
                    <div className="w-full min-h-[180px] flex items-center justify-center border-2 border-dashed border-gray-300 rounded-2xl bg-white">
                         <button
                              onClick={() => navigate("/create-account")}
                              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-xl transition"
                         >
                              <i className="ri-add-circle-line text-xl"></i>
                              Create Account
                         </button>
                    </div>

               ) : (

                    /* Existing Accounts */
                    <>
                         {accountDetails.map((e, idx) => (
                              <div
                                   key={e.account._id || idx}
                                   className="flex flex-col justify-between flex-none w-[320px] min-h-[180px] border bg-white border-gray-100 shadow-sm rounded-2xl p-5"
                              >
                                   {/* Account Top Section */}
                                   <div className="flex justify-between items-start gap-3 px-2 py-2">
                                        <div className="bg-green-100 p-3 rounded-2xl shrink-0">
                                             <i className="ri-bank-fill text-green-600 text-3xl"></i>
                                        </div>

                                        <div className="min-w-0 text-right">
                                             <h2 className="font-bold text-gray-600 break-words">
                                                  {e.account.accountType}
                                             </h2>

                                             <h4 className="font-semibold text-gray-500 text-sm break-all">
                                                  {e.account.accountNumber}
                                             </h4>
                                        </div>
                                   </div>

                                   {/* Account Bottom Section */}
                                   <div className="flex flex-col pl-2 pt-4 min-w-0">
                                        <h1 className="text-2xl sm:text-3xl font-semibold whitespace-nowrap">
                                             <span className="text-xl font-bold mr-1">₹</span>
                                             {Number(e.balance || 0).toLocaleString("en-IN")}
                                        </h1>

                                        <h3 className="text-gray-600 font-semibold text-sm mt-1">
                                             Available Balance
                                        </h3>
                                   </div>
                              </div>
                         ))}

                         {/* Total Balance Container */}
                         <div
                              id="totalBalanceContainer"
                              className="flex flex-col justify-between flex-none w-[320px] min-h-[180px] bg-white border border-gray-100 shadow-sm rounded-2xl p-5"
                         >
                              <div className="flex justify-between items-start gap-3 px-2 py-2">
                                   <div className="bg-blue-100 p-3 rounded-2xl shrink-0">
                                        <i className="ri-wallet-3-fill text-blue-600 text-3xl"></i>
                                   </div>

                                   <div className="text-right">
                                        <h2 className="font-bold text-gray-600">Total Balance</h2>
                                        <h4 className="font-semibold text-gray-500 text-sm">
                                             All Accounts
                                        </h4>
                                   </div>
                              </div>

                              <div className="flex flex-col pl-2 pt-4">
                                   <h1 className="text-2xl sm:text-3xl font-semibold whitespace-nowrap">
                                        <span className="text-xl mr-1 font-bold">₹</span>
                                        {totalBalance.toLocaleString("en-IN")}
                                   </h1>

                                   <h3 className="text-gray-600 font-semibold text-sm mt-1">
                                        Total Available Balance
                                   </h3>
                              </div>
                         </div>
                    </>
               )}
          </div>
     )
}

export default AccountsBalance
