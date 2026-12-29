import axios from "axios";
import toast from "react-hot-toast";
import http from "./http";
import { logout } from "../redux/authSlice";

let toastShown = false;
let interceptorsConfigured = false;

const showToastOnce = (message) => {
  if (!toastShown) {
    toastShown = true;
    toast.error(message);
    setTimeout(() => (toastShown = false), 3000);
  }
};

/** Determine whether an API request targets the client portal (`client/*`) or current client route. */
const isClientContext = (requestUrl = "") => {
  const normalizedUrl = String(requestUrl).replace(/^\/+/, "");
  if (normalizedUrl.startsWith("client/")) {
    return true;
  }

  if (typeof window !== "undefined") {
    return /^\/client(\/|$)/.test(window.location.pathname);
  }

  return false;
};

/**
 * Register global Axios request/response interceptors once per browser session
 * to inject portal-scoped Bearer tokens and handle 401/403/5xx responses.
 * @param {import("@reduxjs/toolkit").Store} store
 */
export const setupAxiosInterceptors = (store) => {
  if (interceptorsConfigured) {
    return;
  }

  interceptorsConfigured = true;

  http.interceptors.request.use(
    (config) => {
      const state = store.getState();

      const adminToken = state.auth?.admin?.token;
      const clientToken = state.auth?.user?.token;
      const isClient = isClientContext(config.url);
      const token = isClient ? clientToken : adminToken;

      if (token && !config.headers.Authorization) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    },
    (error) => Promise.reject(error)
  );

  http.interceptors.response.use(
    (response) => response,
    (error) => {
      // Ignore intentional request cancellations (e.g., AbortController on unmount)
      if (
        axios.isCancel(error) ||
        error?.code === "ERR_CANCELED" ||
        error?.name === "CanceledError"
      ) {
        return Promise.reject(error);
      }

      if (error.response) {
        const { status, data } = error.response;
        const reqUrl = String(error.config?.url || "").replace(/^\/+/, "");

        if (status === 401) {
          showToastOnce(data?.message || "Unauthorized. Please login again.");

          // Avoid redirect loops when invalid credentials trigger 401 on auth forms
          const isAuthAttempt =
            reqUrl === "login" ||
            reqUrl === "client/login" ||
            reqUrl.startsWith("reset-password") ||
            reqUrl.startsWith("client/reset-password");

          if (!isAuthAttempt) {
            const isClient = isClientContext(reqUrl);
            const state = store.getState();
            const hasToken = isClient
              ? Boolean(state.auth?.user?.token)
              : Boolean(state.auth?.admin?.token);

            if (hasToken) {
              store.dispatch(logout({ role: isClient ? "user" : "admin" }));
            }

            if (typeof window !== "undefined") {
              const targetLogin = isClient ? "/client/login" : "/login";
              if (window.location.pathname !== targetLogin) {
                window.location.replace(targetLogin);
              }
            }
          }
        }

        if (status === 403) {
          showToastOnce("Forbidden. No access rights.");
        }

        if (status >= 500) {
          showToastOnce("Server error. Try again later.");
        }
      } else {
        showToastOnce("Network error. Check your connection.");
      }

      return Promise.reject(error);
    }
  );
};
