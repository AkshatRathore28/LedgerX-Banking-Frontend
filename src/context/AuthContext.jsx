
import {
     createContext,
     useContext,
     useEffect,
     useState,
     useCallback
} from "react";

import AxiosInstance from "../api/AxioxInstance";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {

     const [user, setUser] = useState(null);
     const [loading, setLoading] = useState(true);

     // Global pending request count
     const [pendingRequestCount, setPendingRequestCount] = useState(0);


     // Fetch logged-in user
     const fetchLoggedInUser = async () => {
          try {
               const response = await AxiosInstance.get("/users/user-info");

               setUser(response.data?.user || null);

          } catch (error) {
               console.error("Fetch User Error:", error);
               setUser(null);

          } finally {
               setLoading(false);
          }
     };


     // Fetch pending account requests count
     const fetchPendingRequestCount = useCallback(async () => {

          try {

               const response = await AxiosInstance.get(
                    "/admin/account-requests",
                    {
                         params: {
                              status: "PENDING",
                              page: 1,
                              limit: 1
                         }
                    }
               );

               const count = Number(
                    response.data?.pagination?.total ?? 0
               );

               setPendingRequestCount(count);

               return count;

          } catch (error) {

               console.error(
                    "Fetch Pending Request Count Error:",
                    error
               );

               return null;
          }

     }, []);


     // Fetch user when application loads
     useEffect(() => {
          fetchLoggedInUser();
     }, []);


     // Fetch pending count after admin login
     useEffect(() => {

          if (loading) return;

          if (user?.systemUser !== true) {
               setPendingRequestCount(0);
               return;
          }

          // Initial fetch
          fetchPendingRequestCount();

          // Refresh every 30 seconds
          const interval = setInterval(() => {
               fetchPendingRequestCount();
          }, 30000);

          return () => clearInterval(interval);

     }, [user, loading, fetchPendingRequestCount]);


     // Login
     const login = (userData) => {
          setUser(userData);
     };


     // Logout
     const logout = async () => {

          try {

               await AxiosInstance.post("/auth/logout");

               setUser(null);
               setPendingRequestCount(0);

               return true;

          } catch (error) {

               console.error("Logout Error:", error);

               return false;
          }
     };


     return (
          <AuthContext.Provider
               value={{
                    user,
                    setUser,
                    loading,
                    login,
                    logout,
                    fetchLoggedInUser,

                    // Global pending request count
                    pendingRequestCount,
                    fetchPendingRequestCount
               }}
          >
               {children}
          </AuthContext.Provider>
     );
};


export const useAuth = () => {

     const context = useContext(AuthContext);

     if (!context) {
          throw new Error(
               "useAuth must be used inside AuthProvider"
          );
     }

     return context;
};
