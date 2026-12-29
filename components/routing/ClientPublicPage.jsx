"use client";

import AuthRouteGate from "./AuthRouteGate";

export default function ClientPublicPage({ children }) {
  return (
    <AuthRouteGate scope="client" mode="public" redirectTo="/client/dashboard">
      {children}
    </AuthRouteGate>
  );
}
