// import axios from "axios";

// console.log("API BASE:", import.meta.env.VITE_API_URL);

// const api = axios.create({
//   baseURL: import.meta.env.VITE_API_URL,
//   withCredentials: false,
// });

// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");
//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }
//   return config;
// });

// api.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response?.status === 401) {
//       localStorage.removeItem("token");
//       localStorage.removeItem("user");
//       localStorage.removeItem("latestAnalysisId");
//       window.location.href = "/login";
//     }

//     return Promise.reject(error);
//   }
// );

// export default api;


// import axios from "axios";
// console.log("API BASE:", api.defaults.baseURL);

// const api = axios.create({
//   baseURL: "https://ai-resume-analyzer-fpoh.onrender.com/api",
//   withCredentials: false,
// });

//export default api;

// import axios from "axios";

// console.log("API BASE:", api.defaults.baseURL);
// const api = axios.create({
//   baseURL: "https://ai-resume-analyzer-fpoh.onrender.com/api",
// });

// export default api;


import axios from "axios";

const api = axios.create({
  baseURL: "https://ai-resume-analyzer-fpoh.onrender.com/api",
});

export default api;