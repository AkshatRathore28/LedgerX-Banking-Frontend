
import axios from 'axios'

// Axios instance create kiya hai, jisme common configuration rahegi.
const AxioxInstance = axios.create({
     baseURL: "http://localhost:3000/api",
     withCredentials: true,
});

AxioxInstance.interceptors.response.use(
     // Axios ke response ko intercept karta hai.
     // Isme do callbacks hain:
     // 1) Successfully response ko handle karta hai.
     // 2) Error response ko handle karta hai.

     (response) => {
          return response;
     },

     async (error) => {

          // Jis API request mein error aaya tha, uski configuration store karta hai.
          // Baad mein isi request ko retry karenge.
          const originalRequest = error.config;

          if (
               error.response?.status === 401 &&
               originalRequest &&

               // Ye ensure karta hai ki ek hi request baar-baar retry na ho.
               !originalRequest._retry &&

               // Login API ke 401 par refresh API call nahi hogi.
               !originalRequest.url.includes("/auth/login") &&

               // Refresh API ko dobara refresh trigger karne se rokta hai.
               !originalRequest.url.includes("/auth/refresh-token")
          ) {

               // Request par ek custom flag laga diya.
               // Isse ek hi request baar-baar retry nahi hogi.
               originalRequest._retry = true;

               try {

                    // Refresh API ko normal axios se call kar rahe hain,
                    // AxioxInstance se nahi.
                    // Isse refresh API ka response interceptor trigger nahi karega.
                    await axios.post(
                         "http://localhost:3000/api/auth/refresh-token",
                         {},
                         { withCredentials: true }
                    );

                    // Refresh Token Controller successfully execute hone par
                    // naya access token aur refresh token cookies mein set honge.

                    // Purani failed API request naye access token ke saath
                    // dobara execute hogi.
                    return AxioxInstance(originalRequest);

               } catch (refreshError) {

                    // Refresh API fail hone par error return hoga.
                    // Is situation mein user ko dobara login karna pad sakta hai.
                    return Promise.reject(refreshError);
               }
          }

          // Agar error 401 nahi hai ya request already retry ho chuki hai,
          // toh error directly return kar denge.
          return Promise.reject(error);
     }
);

export default AxioxInstance;
