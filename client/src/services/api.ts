import axios from "axios";

const baseURL = "/api";

export const api = axios.create({
  baseURL,
});

api.interceptors.request.use(
  (config) => {
    try {
      const data = localStorage.getItem("auth-storage");
      const auth = data ? JSON.parse(data) : null;
      const token = auth?.state?.token;

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      throw new Error("Failed to parse auth storage", { cause: error });
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);
