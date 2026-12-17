
import { useState, useEffect } from "react";
import AxioxInstance from "../api/AxioxInstance";

const useFetchTransactions = (selectedAccountId) => {

     const [recentTransactions, setRecentTransactions] = useState([]);

     const [recentTransactionsLoading, setRecentTransactionsLoading] = useState(false);

     const [recentTransactionsError, setRecentTransactionsError] = useState("");


     useEffect(() => {

          // If no account is selected
          if (!selectedAccountId) {

               setRecentTransactions([]);
               setRecentTransactionsError("");
               setRecentTransactionsLoading(false);

               return;
          }


          let isMounted = true;


          const fetchRecentTransactions = async () => {

               try {

                    setRecentTransactionsLoading(true);
                    setRecentTransactionsError("");
                    setRecentTransactions([]);

                    const response = await AxioxInstance.get("/transactions", {

                         params: {
                              accountId: selectedAccountId
                         }

                    });


                    console.log(
                         "Selected Account Transactions:",
                         response.data
                    );


                    const transactionList = Array.isArray(response.data)
                         ? response.data
                         : response.data?.transactions || [];


                    if (isMounted) {
                         setRecentTransactions(transactionList);
                    }


               } catch (error) {

                    console.error(
                         "Error fetching account transactions:",
                         error
                    );


                    if (isMounted) {

                         setRecentTransactions([]);

                         setRecentTransactionsError(
                              error.response?.data?.message ||
                              "Unable to fetch Recent Transactions"
                         );

                    }

               } finally {

                    if (isMounted) {
                         setRecentTransactionsLoading(false);
                    }

               }

          };


          fetchRecentTransactions();


          return () => {
               isMounted = false;
          };


     }, [selectedAccountId]);


     return {
          recentTransactions,
          recentTransactionsLoading,
          recentTransactionsError
     };

};

export default useFetchTransactions;
