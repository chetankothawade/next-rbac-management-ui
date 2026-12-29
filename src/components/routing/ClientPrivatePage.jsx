"use client";

import AuthRouteGate from "./AuthRouteGate";

export default function ClientPrivatePage({ children }) {
  return (
    <AuthRouteGate scope="client" mode="private" redirectTo="/client/login">
      {children}
    </AuthRouteGate>
  );
}
