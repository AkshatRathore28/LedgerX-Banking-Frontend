
import AxioxInstance from "./AxioxInstance";

// ========================================
// CUSTOMER ACCOUNT APIs
// ========================================

// Get all customer accounts with search, filters and pagination
export const getCustomerAccounts = async (params = {}) => {
     const response = await AxioxInstance.get("/admin/customer-accounts", {
          params,
     });

     return response.data;
};

// Get single account details
export const getAccountDetails = async (accountId) => {
     const response = await AxioxInstance.get(
          `/admin/customer-accounts/${accountId}`
     );

     return response.data;
};

// ========================================
// ACCOUNT STATUS APIs
// ========================================

// Block account
export const blockAccount = async (accountId) => {
     const response = await AxioxInstance.patch(
          `/admin/accounts/${accountId}/block`
     );

     return response.data;
};

// Unblock account
export const unblockAccount = async (accountId) => {
     const response = await AxioxInstance.patch(
          `/admin/accounts/${accountId}/unblock`
     );

     return response.data;
};

// Restrict debit transactions
export const restrictAccountDebit = async (accountId) => {
     const response = await AxioxInstance.patch(
          `/admin/accounts/${accountId}/restrict-debit`
     );

     return response.data;
};

// Remove debit restriction
export const unrestrictAccountDebit = async (accountId) => {
     const response = await AxioxInstance.patch(
          `/admin/accounts/${accountId}/unrestrict-debit`
     );

     return response.data;
};

// ========================================
// ACCOUNT TRANSACTION APIs
// ========================================

export const getAccountTransactions = async (accountId, params = {}) => {
     const response = await AxioxInstance.get(
          `/admin/accounts/${accountId}/transactions`,
          { params }
     );

     return response.data;
};

// ========================================
// ACCOUNT CLOSURE REQUEST APIs
// ========================================

// Get account closure requests
export const getAccountClosureRequests = async (params = {}) => {
     const response = await AxioxInstance.get(
          "/admin/account-close-requests",
          { params }
     );

     return response.data;
};

// Approve account closure request
export const approveAccountClosure = async (requestId) => {
     const response = await AxioxInstance.patch(
          `/admin/account-close-requests/${requestId}/approve`
     );

     return response.data;
};

// Reject account closure request
export const rejectAccountClosure = async (requestId) => {
     const response = await AxioxInstance.patch(
          `/admin/account-close-requests/${requestId}/reject`
     );

     return response.data;
};


// ========================================
// CASH DEPOSIT API
// ========================================

// Create cash deposit transaction (System User)
export const createCashDepositTransaction = async (payload) => {
     const response = await AxioxInstance.post(
          "/transactions/system/cash-deposit",
          payload
     );

     return response.data;
};
