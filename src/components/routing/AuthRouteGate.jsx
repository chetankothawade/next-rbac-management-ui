"use client";

import { useSelector } from "react-redux";

import Loader from "@/src/components/Loader";
import { PrivateRoute } from "@/src/components/PrivateRoute";
import { PublicRoute } from "@/src/components/PublicRoute";

/**
 * Client-side route gate for `"private"` (authenticated) or `"public"` (guest-only) pages.
 * Renders a loader until Redux finishes reading `localStorage` auth state.
 */
export default function AuthRouteGate({
  children,
  scope = "admin",
  mode = "private",
  redirectTo,
}) {
  const token = useSelector((state) =>
    scope === "client" ? state.auth.user?.token : state.auth.admin?.token
  );
  const loading = useSelector((state) => state.auth.loading);

  if (loading) {
    return <Loader />;
  }

  const isAuthenticated = Boolean(token);

  if (mode === "public") {
    return (
      <PublicRoute
        isAuthenticated={isAuthenticated}
        redirectTo={redirectTo}
        element={children}
      />
    );
  }

  return (
    <PrivateRoute
      isAuthenticated={isAuthenticated}
      redirectTo={redirectTo}
      element={children}
    />
  );
}
