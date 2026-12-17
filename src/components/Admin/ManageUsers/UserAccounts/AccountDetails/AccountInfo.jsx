import {
     ACCOUNT_TYPE_CONFIG,
     formatCurrency,
     formatDate,
} from "../userAccounts.config";

const AccountInfo = ({ account }) => {
     if (!account) return null;

     const details = [
          {
               label: "Account Holder",
               value: account.accountHolder || "N/A",
          },
          {
               label: "Account Number",
               value: account.accountNumber || "N/A",
          },
          {
               label: "IFSC Code",
               value: account.ifscCode || "N/A",
          },
          {
               label: "Account Type",
               value:
                    ACCOUNT_TYPE_CONFIG[account.accountType] ||
                    account.accountType ||
                    "N/A",
          },
          {
               label: "Balance",
               value: formatCurrency(account.balance, account.currency),
          },
          {
               label: "Currency",
               value: account.currency || "INR",
          },
          {
               label: "Created At",
               value: formatDate(account.createdAt),
          },
     ];

     return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
               {details.map((item) => (
                    <div
                         key={item.label}
                         className="p-4 rounded-xl bg-gray-50 border border-gray-100"
                    >
                         <p className="text-xs text-gray-500 mb-1">
                              {item.label}
                         </p>

                         <p className="text-sm font-semibold text-gray-800 break-all">
                              {item.value}
                         </p>
                    </div>
               ))}
          </div>
     );
};

export default AccountInfo;