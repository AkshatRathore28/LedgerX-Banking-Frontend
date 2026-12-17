
import UserTransactionsPage from "./UserTransactionsPage";

const UserTransactions = ({ userId }) => {
     if (!userId) {
          return (
               <div className="rounded-2xl border border-amber-100 bg-amber-50 p-5">
                    <p className="text-sm font-medium text-amber-700">
                         Select a customer to view their transactions.
                    </p>
               </div>
          );
     }

     return <UserTransactionsPage userId={userId} />;
};

export default UserTransactions;
