"use client";

import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../components/Loader";
import Redirect from "./routing/Redirect";
import { fetchAccess } from "../redux/accessSlice";
import { isSuperAdmin } from "../utils/rbac";

/**
 * Role and RBAC permission guard for protected admin views.
 * Note: Client-side enforcement only; backend endpoints must independently validate authorization.
 */
const ProtectedRoute = ({
  element,
  permission = "view",
  module,
  allowedRoles = null,
}) => {
  const dispatch = useDispatch();

  const userData = useSelector((state) => state.auth.admin);
  const list = useSelector((state) => state.access.list);
  const roleModules = useSelector((state) => state.access.roleModules);
  const loading = useSelector((state) => state.access.loading);
  const loaded = useSelector((state) => state.access.loaded);
  const error = useSelector((state) => state.access.error);

  const userUuid = userData?.user?.uuid;
  const userRole = userData?.role || userData?.user?.role;

  // Ensure RBAC permissions are loaded even on routes checked before LayoutWrapper mounts.
  useEffect(() => {
    if (userUuid && !loading && !loaded) {
      dispatch(fetchAccess(userUuid));
    }
  }, [dispatch, userUuid, loaded, loading]);

  if (allowedRoles?.length) {
    if (!allowedRoles.includes(userRole)) {
      return <Redirect to="/forbidden" replace />;
    }
    return element;
  }

  if (loading || !loaded) return <Loader />;

  if (error) return <Redirect to="/forbidden" replace />;

  if (isSuperAdmin(userRole)) {
    return element;
  }

  if (!roleModules?.includes(module)) {
    return <Redirect to="/forbidden" replace />;
  }

  const hasPermission = list?.[module]?.includes(permission);

  if (!hasPermission) {
    return <Redirect to="/forbidden" replace />;
  }

  return element;
};

export default ProtectedRoute;
