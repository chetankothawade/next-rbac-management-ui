"use client";

import { useCallback } from "react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { loginSuccess, logout } from "../redux/authSlice";
import { isAdminRole } from "../utils/rbac";

const getRoleBasePath = (role) => (isAdminRole(role) ? "" : "/client");

/**
 * Provide memoized Redux login/logout actions paired with portal-aware redirects.
 */
export const useAuthHandlers = () => {
  const dispatch = useDispatch();
  const router = useRouter();

  const handleLogin = useCallback(
    (user, token, role) => {
      dispatch(loginSuccess({ user, token, role }));
      const basePath = getRoleBasePath(role);
      router.replace(`${basePath}/dashboard`);
    },
    [dispatch, router]
  );

  const handleLogout = useCallback(
    (response, role) => {
      dispatch(logout({ role }));
      toast.success(response?.data?.message || "Logged out successfully");
      const basePath = getRoleBasePath(role);
      router.replace(`${basePath}/login`);
    },
    [dispatch, router]
  );

  const handleLoginAuth = useCallback(
    (user, token, role) => {
      dispatch(loginSuccess({ user, token, role }));
    },
    [dispatch]
  );

  return { handleLogin, handleLogout, handleLoginAuth };
};
