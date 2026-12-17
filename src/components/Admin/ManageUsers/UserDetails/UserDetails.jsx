
import UserDetailsPage from "./UserDetailsPage";

const UserDetails = ({ userId }) => {
     if (!userId) {
          return (
               <div className="rounded-xl border border-dashed border-gray-300 bg-white p-8 text-center">
                    <p className="text-sm text-gray-500">
                         Select a user to view their details.
                    </p>
               </div>
          );
     }

     return <UserDetailsPage userId={userId} />;
};

export default UserDetails;
