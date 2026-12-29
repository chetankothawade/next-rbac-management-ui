"use client";

import { Suspense, useEffect } from "react";
import { Provider } from "react-redux";
import { Toaster } from "react-hot-toast";

import store from "@/src/redux/store";
import { initAuth } from "@/src/redux/authSlice";
import { setupAxiosInterceptors } from "@/src/utils/setupAxiosInterceptors";
import Loader from "@/src/components/Loader";
import "@/src/i18n";

let initialized = false;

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
      <Suspense fallback={<Loader />}>{children}</Suspense>
    </Provider>
  );
}
