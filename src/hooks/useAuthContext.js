"use client";

import { useMemo } from "react";
import { useSelector } from "react-redux";
import { usePathname } from "next/navigation";

/**
 * Resolve normalized authentication metadata for the active portal
 * based on whether the current route sits under `/client`.
 */
export const useAuthContext = () => {
  const pathname = usePathname();
  const isClient = /^\/client(\/|$)/.test(pathname);

  const authSlice = useSelector((state) =>
    isClient ? state.auth.user : state.auth.admin
  );

  return useMemo(() => {
    const authUser = authSlice?.user ?? null;

    return {
      isClient,
      authType: isClient ? "client" : "admin",
      isAuthenticated: Boolean(authSlice?.token),
      authUser,
      authUuid: authUser?.uuid ?? null,
      authUserName: authUser?.name ?? (isClient ? "Client" : "Admin"),
      authUserRole: authUser?.role ?? (isClient ? "client" : "admin"),
      authUserStatus: authUser?.status ?? null,
    };
  }, [authSlice, isClient]);
};
