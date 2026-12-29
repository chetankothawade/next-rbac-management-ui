"use client";

import AuthRouteGate from "./AuthRouteGate";

export default function AdminPrivatePage({ children }) {
  return (
    <AuthRouteGate scope="admin" mode="private" redirectTo="/login">
      {children}
    </AuthRouteGate>
  );
}
