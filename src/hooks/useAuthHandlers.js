"use client";

import { useCallback } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { loginSuccess, logout } from "../redux/authSlice";
import { isAdminRole } from "../utils/rbac";

const getRoleBasePath = (role) => (isAdminRole(role) ? "" : "/client");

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
