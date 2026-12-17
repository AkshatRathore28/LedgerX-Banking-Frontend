
import AxioxInstance from "./AxioxInstance";

// Fetch dashboard analytics for selected period
export const fetchOverviewAnalytics = async (period = "6months") => {
     const response = await AxioxInstance.get(
          "/admin/overview-analytics",
          {
               params: { period }
          }
     );

     return response.data;
};

// Fetch admin dashboard statistics
export const fetchDashboardStats = async () => {
     const response = await AxioxInstance.get(
          "/admin/dashboard/stats"
     );

     return response.data;
};