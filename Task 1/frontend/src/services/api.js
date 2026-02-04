import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:7000/api", // ✅ backend correct port
});

// JWT token attach for protected routes
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default API;
