// src/redux/authSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { isAdminRole } from "../utils/rbac";

/** Map a user role to its isolated `localStorage` namespace (`admin` or `client`). */
const prefixForRole = (role) => (isAdminRole(role) ? "admin" : "client");

/** Parse JSON safely without throwing on corrupted storage entries. */
const safeParse = (value) => {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
};

const EMPTY_AUTH = {
  user: null,
  token: null,
  role: null,
  isAuth: false,
};

/**
 * Validate whether a JWT `exp` claim has elapsed.
 * Non-JWT opaque tokens and malformed payloads fail open so the API validates them server-side.
 */
const isTokenExpired = (token) => {
  if (!token || typeof token !== "string") return true;
  const parts = token.split(".");
  if (parts.length !== 3) return false;

  try {
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const payload = JSON.parse(atob(base64));
    if (typeof payload?.exp === "number") {
      return Date.now() >= payload.exp * 1000;
    }
    return false;
  } catch {
    return false;
  }
};

/** Hydrate portal session state from `localStorage`, purging expired tokens on read. */
const getAuthFromStorage = (prefix) => {
  if (typeof window === "undefined") {
    return { ...EMPTY_AUTH };
  }

  const token = localStorage.getItem(`${prefix}_auth_token`);
  if (!token || isTokenExpired(token)) {
    localStorage.removeItem(`${prefix}_user`);
    localStorage.removeItem(`${prefix}_auth_token`);
    localStorage.removeItem(`${prefix}_role`);
    localStorage.removeItem(`${prefix}_is_auth`);
    return { ...EMPTY_AUTH };
  }

  return {
    user: safeParse(localStorage.getItem(`${prefix}_user`)),
    token,
    role: localStorage.getItem(`${prefix}_role`),
    isAuth: localStorage.getItem(`${prefix}_is_auth`) === "true",
  };
};

/** Start unauthenticated on SSR & first client paint to prevent hydration mismatches. */
const initialState = {
  admin: { ...EMPTY_AUTH },
  user: { ...EMPTY_AUTH },
  loading: true,
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    /** Hydrate both admin and client auth slices on the client after mount. */
    initAuth: (state) => {
      state.admin = getAuthFromStorage("admin");
      state.user = getAuthFromStorage("client");
      state.loading = false;
    },

    /** Persist authenticated session state and token (when updated) to Redux and `localStorage`. */
    loginSuccess: (state, action) => {
      const { user, token, role } = action.payload;
      const prefix = prefixForRole(role);
      const target = prefix === "admin" ? state.admin : state.user;

      target.user = user;
      target.role = role;
      target.isAuth = true;

      if (typeof window !== "undefined") {
        if (token) {
          target.token = token;
          localStorage.setItem(`${prefix}_auth_token`, token);
        }

        localStorage.setItem(`${prefix}_user`, JSON.stringify(user));
        localStorage.setItem(`${prefix}_role`, role);
        localStorage.setItem(`${prefix}_is_auth`, "true");
      } else if (token) {
        target.token = token;
      }

      state.loading = false;
    },

    /** Clear portal session state from Redux and `localStorage` (`access` and `modules` reset via extraReducers). */
    logout: (state, action) => {
      const role = action.payload?.role;
      const prefix = prefixForRole(role);

      const target = prefix === "admin" ? state.admin : state.user;

      target.user = null;
      target.token = null;
      target.role = null;
      target.isAuth = false;

      if (typeof window !== "undefined") {
        localStorage.removeItem(`${prefix}_user`);
        localStorage.removeItem(`${prefix}_auth_token`);
        localStorage.removeItem(`${prefix}_role`);
        localStorage.removeItem(`${prefix}_is_auth`);
      }

      state.loading = false;
    },
  },
});

export const { initAuth, loginSuccess, logout } = authSlice.actions;
export default authSlice.reducer;
