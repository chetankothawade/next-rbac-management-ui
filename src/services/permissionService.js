import http from "../utils/http";

/** API service for sidebar navigation menus, user permissions, and role-module matrices. */
const permissionService = {
  getSideMenu: (config = {}) =>
    http.get("user-permissions/side-menu", config),

  getModuleAccess: (userUuid, config = {}) =>
    http.get(
      `user-permissions/${encodeURIComponent(userUuid)}/module-access`,
      config
    ),

  getUserPermissions: (userUuid, config = {}) =>
    http.get(
      `user-permissions/${encodeURIComponent(userUuid)}/getAll`,
      config
    ),

  toggleUserPermission: (payload) =>
    http.post("user-permissions/toggle", payload),

  getRoleMatrix: (config = {}) => http.get("role-modules/matrix", config),

  toggleRoleModule: (payload) => http.post("role-modules/toggle", payload),
};

export default permissionService;
