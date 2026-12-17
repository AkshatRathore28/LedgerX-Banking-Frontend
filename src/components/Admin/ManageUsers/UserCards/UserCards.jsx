
import UserCardsPage from "./UserCardsPage";

const UserCards = ({ userId }) => {
     if (!userId) {
          return (
               <div className="rounded-2xl border border-amber-100 bg-amber-50 p-5">
                    <p className="text-sm font-medium text-amber-700">
                         Select a customer to view their cards.
                    </p>
               </div>
          );
     }

     return <UserCardsPage userId={userId} />;
};

export default UserCards;
