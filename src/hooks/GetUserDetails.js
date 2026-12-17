
import { useState, useEffect } from "react";
import AxioxInstance from "../api/AxioxInstance";

const useUserDetails = () => {
     const [userDetails, setUserDetails] = useState(null);
     const [loading, setLoading] = useState(true);

     const getUserDetails = async () => {
          try {
               const response = await AxioxInstance.get("/users/user-info");

               setUserDetails(response.data.user);

          } catch (error) {
               console.log("User Details Error:", error);
          } finally {
               setLoading(false);
          }
     };

     useEffect(() => {
          getUserDetails();
     }, []);

     return { userDetails, loading };
};

export default useUserDetails;
