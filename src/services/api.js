import axios from "axios";

// Create Axios instance
const api = axios.create({
  baseURL: "http://localhost:3001", 
  timeout: 5000, // optional
});

// Add a request interceptor to include token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // or sessionStorage / Redux store
    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;