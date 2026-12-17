
import { useState, useEffect } from "react";
import AxioxInstance from "../api/AxioxInstance";

const useUserAccountsDetails = () => {
     const [accountDetails, setAccountDetails] = useState([]);
     const [loading, setLoading] = useState(true);
     const [error, setError] = useState(null);

     useEffect(() => {
          const getUserAccountsDetails = async () => {
               try {
                    setLoading(true);

                    const response = await AxioxInstance.get(
                         "/accounts/getUserAccounts"
                    );

                    setAccountDetails(response.data);
               } catch (error) {
                    console.log(
                         "User Accounts Details Error : ",
                         error
                    );

                    setError(error);
               } finally {
                    setLoading(false);
               }
          };

          getUserAccountsDetails();
     }, []);

     return {
          accountDetails,
          loading,
          error
     };
};

export default useUserAccountsDetails;
