
import AxioxInstance from "./AxioxInstance";

// Fetch all admin ledger entries with filters and pagination.
export const fetchAdminLedgerEntries = async (params = {}) => {
     const response = await AxioxInstance.get(
          "/admin/ledger-entries",
          { params }
     );

     return response.data;
};
