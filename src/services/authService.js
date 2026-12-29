import http from "../utils/http";

/** Authentication endpoints split by admin and client portals. */
const authService = {
  adminLogin: (data) => http.post("login", data),
  adminRegister: (data) => http.post("register", data),
  adminForgotPassword: (data) => http.post("forgot-password", data),
  adminResetPassword: (data) => http.post("reset-password", data),
  adminLogout: (role) => http.post("logout", { role }),

  clientLogin: (data) => http.post("client/login", data),
  clientRegister: (data) => http.post("client/register", data),
  clientForgotPassword: (data) => http.post("client/forgot-password", data),
  clientResetPassword: (data) => http.post("client/reset-password", data),
  clientLogout: (role) => http.post("client/logout", { role }),
};

export default authService;
