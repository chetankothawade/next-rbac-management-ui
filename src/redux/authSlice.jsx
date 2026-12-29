// src/redux/authSlice.jsx
import { createSlice } from "@reduxjs/toolkit";

/** Admin roles */
const adminRoles = ["admin", "super_admin", "system_admin", "editor"];

/** Select prefix based on role */
const prefixForRole = (role) =>
  adminRoles.includes(role) ? "admin" : "client";

/** Safe JSON parse */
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

/** Check if a JWT token is expired (opaque non-JWT tokens are treated as non-expired) */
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

/** Load auth from localStorage */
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

/** Initial State — deterministic on SSR & initial client render to prevent hydration mismatches */
const initialState = {
  admin: { ...EMPTY_AUTH },
  user: { ...EMPTY_AUTH },
  loading: true,
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    /** Called when app boots on client to hydrate auth from localStorage */
    initAuth: (state) => {
      state.admin = getAuthFromStorage("admin");
      state.user = getAuthFromStorage("client");
      state.loading = false;
    },

    /** Login successful */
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

    /** Logout */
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
