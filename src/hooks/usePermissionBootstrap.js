"use client";

import { useEffect } from "react";
import { useDispatch } from "react-redux";

import { fetchModules } from "../redux/modulesSlice";
import { fetchAccess } from "../redux/accessSlice";

/**
 * Lazily load sidebar modules and user RBAC permissions once per authenticated session.
 */
export default function usePermissionBootstrap({
  token,
  userUuid,
  modulesLoaded,
  modulesLoading,
  accessLoaded,
  accessLoading,
}) {
  const dispatch = useDispatch();

  useEffect(() => {
    if (!token) return;

    if (!modulesLoaded && !modulesLoading) {
      dispatch(fetchModules());
    }

    if (userUuid && !accessLoaded && !accessLoading) {
      dispatch(fetchAccess(userUuid));
    }
  }, [
    accessLoaded,
    accessLoading,
    dispatch,
    modulesLoaded,
    modulesLoading,
    token,
    userUuid,
  ]);
}
