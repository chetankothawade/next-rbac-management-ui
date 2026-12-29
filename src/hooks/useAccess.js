"use client";

import { useSelector } from "react-redux";
import { usePathname } from "next/navigation";
import { useMemo } from "react";
import { isSuperAdmin } from "../utils/rbac";
import { selectNormalizedAccess } from "../redux/accessSlice";

/**
 * Evaluate whether the current portal user has `permission` on `moduleName`.
 * Super-admin roles bypass granular module checks; comparisons are case-insensitive.
 * @param {string} moduleName
 * @param {string} permission
 * @returns {boolean}
 */
const useAccess = (moduleName, permission) => {
  const pathname = usePathname();
  const isClient = /^\/client(\/|$)/.test(pathname);

  const userData = useSelector((state) =>
    isClient ? state.auth.user : state.auth.admin
  );
  const accessObj = useSelector(selectNormalizedAccess);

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
