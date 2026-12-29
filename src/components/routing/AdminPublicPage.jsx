"use client";

import AuthRouteGate from "./AuthRouteGate";

export default function AdminPublicPage({ children }) {
  return (
    <AuthRouteGate scope="admin" mode="public" redirectTo="/dashboard">
      {children}
    </AuthRouteGate>
  );
}
