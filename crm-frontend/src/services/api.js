import axios from "axios";

const api = axios.create({
  baseURL: "https://crm-backend-vdg1.onrender.com/api",
});

api.interceptors.request.use(
  (config) => {

    // Don't send token while logging in
    if (config.url === "/auth/login") {
      return config;
    }

    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

export default api;