
import AxioxInstance from "../../../api/AxioxInstance";

const BASE_URL = "/admin/cards";

const cardService = {
     getStats: async () => {
          const response = await AxioxInstance.get(`${BASE_URL}/stats`);
          return response.data;
     },

     getCards: async (params = {}) => {
          const response = await AxioxInstance.get(BASE_URL, { params });
          return response.data;
     },

     getCardDetails: async (cardId) => {
          const response = await AxioxInstance.get(`${BASE_URL}/${cardId}`);
          return response.data;
     },

     getOpeningRequests: async (params = {}) => {
          const response = await AxioxInstance.get(`${BASE_URL}/requests`, { params });
          return response.data;
     },

     reviewOpeningRequest: async (cardId, payload) => {
          const response = await AxioxInstance.patch(
               `${BASE_URL}/requests/${cardId}`,
               payload
          );
          return response.data;
     },

     getClosureRequests: async (params = {}) => {
          const response = await AxioxInstance.get(
               `${BASE_URL}/closure-requests`,
               { params }
          );
          return response.data;
     },


     reviewClosureRequest: async (cardId, payload) => {
          const response = await AxioxInstance.patch(
               `${BASE_URL}/closure-requests/${cardId}`,
               {
                    action: payload.action,
                    adminRemark: payload.remark,
               }
          );

          return response.data;
     },


     blockCard: async (cardId, reason) => {
          const response = await AxioxInstance.patch(
               `${BASE_URL}/${cardId}/block`,
               { reason }
          );
          return response.data;
     },

     unblockCard: async (cardId) => {
          const response = await AxioxInstance.patch(
               `${BASE_URL}/${cardId}/unblock`
          );
          return response.data;
     },
};

export default cardService;
