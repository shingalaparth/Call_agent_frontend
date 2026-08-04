import axios from "axios";
import { routes } from "@/app/routes/paths";

// Create an axios instance for authenticated requests
export const axiosApi = axios.create({
  baseURL: import.meta.env.VITE_BASE_URL,
});

let isRefreshing = false;
let failedQueue = [];

const USER_TIMEZONE =
  typeof window !== "undefined"
    ? Intl.DateTimeFormat().resolvedOptions().timeZone
    : "UTC";

const processQueue = (error, token = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

const safeStorageAccess = (callback) => {
  if (typeof window !== "undefined") {
    try {
      return callback();
    } catch (error) {
      console.error("Storage access error:", error?.message);
      throw error;
    }
  }
  throw new Error("Window is not defined");
};

axiosApi.interceptors.request.use(
  (config) => {
    config.headers = config.headers ?? {};
    config.headers["x-timezone"] = USER_TIMEZONE;
    safeStorageAccess(() => {
      const accessToken = window.localStorage?.getItem("accessToken");
      const organization = window.localStorage?.getItem("organization");
      const workspace = window.localStorage?.getItem("workspace");

      const privatekey = window.sessionStorage?.getItem("privatekey");
      const publicKey = window.sessionStorage?.getItem("publicKey");

      if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
      if (organization && !config.headers.organization)
        config.headers.organization = organization;
      if (workspace && !config.headers.workspace)
        config.headers.workspace = workspace;
      if (privatekey) config.headers["x-private-key"] = privatekey;
      if (publicKey) config.headers["x-public-key"] = publicKey;
    });
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

axiosApi.interceptors.response.use(
  (response) => response,
  async (error) => {
    const status = error?.response?.status;
    const newToken = error?.response?.data?.data?.token;
    const originalRequest = { ...error.config };

    if (status === 401) {
      if (originalRequest._retry) {
        safeStorageAccess(() => {
          localStorage.clear();
          sessionStorage.clear();
          window.location.href = routes.auth.login;
        });
        return Promise.reject(error);
      }

      originalRequest._retry = true;

      if (newToken) {
        if (isRefreshing) {
          return new Promise((resolve, reject) => {
            failedQueue.push({ resolve, reject });
          })
            .then((token) => {
              originalRequest.headers = originalRequest.headers ?? {};
              originalRequest.headers.Authorization = `Bearer ${token}`;
              return axiosApi(originalRequest);
            })
            .catch((err) => Promise.reject(err));
        }

        isRefreshing = true;

        try {
          safeStorageAccess(() => {
            window.localStorage.setItem("accessToken", newToken);
          });

          originalRequest.headers = originalRequest.headers ?? {};
          originalRequest.headers.Authorization = `Bearer ${newToken}`;

          processQueue(null, newToken);
          isRefreshing = false;

          return axiosApi(originalRequest);
        } catch (err) {
          processQueue(err, null);
          isRefreshing = false;
          return Promise.reject(err);
        }
      } else {
        safeStorageAccess(() => {
          localStorage.clear();
          sessionStorage.clear();
          window.location.href = routes.auth.login;
        });
        return Promise.reject(error);
      }
    }

    if (status === 402) {
      safeStorageAccess(() => {
        if (window.location.pathname !== routes.common.wallet) {
          window.location.href = routes.common.wallet;
        }
      });
      return Promise.reject(error);
    }

    if (status === 403) {
      safeStorageAccess(() => {
        localStorage.clear();
        sessionStorage.clear();
        window.location.href = routes.auth.login;
      });
      return Promise.reject(error);
    }

    return Promise.reject(error);
  },
);
