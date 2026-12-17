import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const PublicRoute = () => {
     const { user, loading } = useAuth();

     if (loading) {
          return (
               <div className="flex min-h-screen items-center justify-center">
                    <p className="text-gray-600">Checking authentication...</p>
               </div>
          );
     }

     if (user) {
          return (
               <Navigate
                    to={user.systemUser ? "/admin/dashboard" : "/dashboard"}
                    replace
               />
          );
     }

     return <Outlet />;
};

export default PublicRoute;