import axios from "axios";

export const adminUrl = "https://api.nodesandthemoon.com/";

export const api = axios.create({
  baseURL: adminUrl,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => Promise.reject(error),
);

// Optional: Response interceptor (e.g. for error handling)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle common errors (401, 403, 500) here if needed
    return Promise.reject(error);
  },
);

export default api;
