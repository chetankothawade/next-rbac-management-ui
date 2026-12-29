"use client";

import { useSelector } from "react-redux";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { isSuperAdmin } from "../utils/helpers";

const useAccess = (moduleName, permission) => {
  const pathname = usePathname();
  const isClient = /^\/client(\/|$)/.test(pathname);

  const userData = useSelector((state) =>
    isClient ? state.auth.user : state.auth.admin
  );
  const accessList = useSelector((state) => state.access.list);

  const accessObj = useMemo(() => {
    const raw = accessList || {};
    const normalized = {};

    Object.keys(raw).forEach((key) => {
      normalized[key.toLowerCase()] = raw[key];
    });

    return normalized;
  }, [accessList]);

  return useMemo(() => {
    if (!userData) return false;

    const userRole = userData?.role || userData?.user?.role;
    if (isSuperAdmin(userRole)) {
      return true;
    }

    if (!Object.keys(accessObj).length) return false;

    const moduleKey = moduleName?.toLowerCase();
    const modulePermissions = accessObj[moduleKey] || [];

    return modulePermissions.includes(permission);
  }, [userData, accessObj, moduleName, permission]);
};

export default useAccess;
