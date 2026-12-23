import axios from "axios";
import { store } from "../Redux/store";
import { requestFinished, requestStarted } from "../Redux/Reducers/loadingSlice";
import { clearAuthSession, getRefreshToken, refreshAuthSession } from "./authSession";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api/v1",
  timeout: Number(import.meta.env.VITE_API_TIMEOUT) || 10000,
  headers: {
    Accept: "application/json",
  },
});

let refreshPromise = null;

const getNewAccessToken = () => {
  if (!refreshPromise) {
    refreshPromise = refreshAuthSession().finally(() => {
      refreshPromise = null;
    });
  }

  return refreshPromise;
};

api.interceptors.request.use(
  (config) => {
    store.dispatch(requestStarted());
    const token = localStorage.getItem("acesstoken");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    if (import.meta.env.DEV) console.debug("API request", config.method?.toUpperCase(), config.url);
    return config;
  },
  (error) => {
    store.dispatch(requestFinished());
    return Promise.reject(error);
  },
);

api.interceptors.response.use(
  (response) => {
    store.dispatch(requestFinished());
    return response;
  },
  async (error) => {
    store.dispatch(requestFinished());
    const isLoginRequest = error.config?.url?.includes("/auth/sync");
    const isRefreshRequest = error.config?.url?.includes("/auth/refresh-tokens");
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      originalRequest &&
      !isLoginRequest &&
      !isRefreshRequest &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;

      if (getRefreshToken()) {
        try {
          const accessToken = await getNewAccessToken();
          if (accessToken) {
            originalRequest.headers = originalRequest.headers || {};
            originalRequest.headers.Authorization = `Bearer ${accessToken}`;
            return api(originalRequest);
          }
        } catch (refreshError) {
          if (import.meta.env.DEV) console.error("Token refresh failed", refreshError);
        }
      }

      clearAuthSession();
      if (window.location.pathname !== "/") window.location.replace("/");
    }
    if (import.meta.env.DEV) console.error("API error", error.response?.status, error.response?.data);
    return Promise.reject(error);
  },
);

export default api;
