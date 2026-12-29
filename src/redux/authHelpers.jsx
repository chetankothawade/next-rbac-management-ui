"use client";

import { useCallback } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { loginSuccess, logout } from "./authSlice";

const getRoleBasePath = (role) => {
  const adminRoles = ["admin", "super_admin", "system_admin", "editor"];
  return adminRoles.includes(role) ? "" : "/client";
};

export const useAuthHandlers = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = useCallback(
    (user, token, role) => {
      dispatch(loginSuccess({ user, token, role }));
      const basePath = getRoleBasePath(role);
      navigate(`${basePath}/dashboard`, { replace: true });
    },
    [dispatch, navigate]
  );

  const handleLogout = useCallback(
    (response, role) => {
      dispatch(logout({ role }));
      toast.success(response?.data?.message || "Logged out successfully");
      const basePath = getRoleBasePath(role);
      navigate(`${basePath}/login`, { replace: true });
    },
    [dispatch, navigate]
  );

  const handleLoginAuth = useCallback(
    (user, token, role) => {
      dispatch(loginSuccess({ user, token, role }));
    },
    [dispatch]
  );

  return { handleLogin, handleLogout, handleLoginAuth };
};
