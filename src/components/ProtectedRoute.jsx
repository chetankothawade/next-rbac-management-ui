"use client";

import React, { useEffect } from "react";
import { Navigate } from "react-router-dom";
import { usePathname } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import Loader from "../components/Loader";
import { fetchAccess } from "../redux/accessSlice";

const SUPER_ADMIN_ROLES = ["super_admin", "system_admin"];

const ProtectedRoute = ({
  element,
  permission = "view",
  module,
  allowedRoles = null,
}) => {
  const dispatch = useDispatch();
  const pathname = usePathname();
  const isClient = /^\/client(\/|$)/.test(pathname);

  const userData = useSelector((state) =>
    isClient ? state.auth.user : state.auth.admin
  );
  const list = useSelector((state) => state.access.list);
  const roleModules = useSelector((state) => state.access.roleModules);
  const loading = useSelector((state) => state.access.loading);
  const loaded = useSelector((state) => state.access.loaded);
  const error = useSelector((state) => state.access.error);

  const userUuid = userData?.user?.uuid;
  const userRole = userData?.role || userData?.user?.role;

  useEffect(() => {
    if (userUuid && !loading && !loaded) {
      dispatch(fetchAccess(userUuid));
    }
  }, [dispatch, userUuid, loaded, loading]);

  if (allowedRoles?.length) {
    if (!allowedRoles.includes(userRole)) {
      return <Navigate to="/forbidden" replace />;
    }
    return element;
  }

  if (loading || !loaded) return <Loader />;

  if (error) return <Navigate to="/forbidden" replace />;

  if (SUPER_ADMIN_ROLES.includes(userRole)) {
    return element;
  }

  if (!roleModules?.includes(module)) {
    return <Navigate to="/forbidden" replace />;
  }

  const hasPermission = list?.[module]?.includes(permission);

  if (!hasPermission) {
    return <Navigate to="/forbidden" replace />;
  }

  return element;
};

export default ProtectedRoute;
