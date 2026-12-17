
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const AdminProtectedRoute = () => {
     const { user, loading } = useAuth();

     if (loading) {
          return (
               <div className="flex min-h-screen items-center justify-center">
                    <p className="text-gray-600">Checking authentication...</p>
               </div>
          );
     }

     // User login nahi hai
     if (!user) {
          return <Navigate to="/login" replace />;
     }

     // Normal user ko Admin routes access nahi karne dena
     if (!user.systemUser) {
          return <Navigate to="/dashboard" replace />;
     }

     return <Outlet />;
};

export default AdminProtectedRoute;
