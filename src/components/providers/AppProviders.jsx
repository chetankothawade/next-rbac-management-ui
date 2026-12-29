"use client";

import { useEffect } from "react";
import { Provider } from "react-redux";
import { Toaster } from "react-hot-toast";

import store from "@/src/redux/store";
import { initAuth } from "@/src/redux/authSlice";
import { setupAxiosInterceptors } from "@/src/utils/setupAxiosInterceptors";
import "@/src/i18n";

// Module-level guard avoids re-registering interceptors across React 19 Strict Mode double-mounts.
let initialized = false;

/** Client-side initializer that hydrates persisted auth and attaches Axios interceptors once. */
function Bootstrapper() {
  useEffect(() => {
    if (initialized) {
      return;
    }

    initialized = true;
    store.dispatch(initAuth());
    setupAxiosInterceptors(store);
  }, []);

  return null;
}

export default function AppProviders({ children }) {
  return (
    <Provider store={store}>
      <Bootstrapper />
      <Toaster position="top-center" reverseOrder={false} />
      {children}
    </Provider>
  );
}
