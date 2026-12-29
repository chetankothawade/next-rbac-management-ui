// src/utils/rbac.js

export const ADMIN_ROLES = ["admin", "super_admin", "system_admin", "editor"];
export const SUPER_ADMIN_ROLES = ["super_admin", "system_admin"];

export const isAdminRole = (role) => ADMIN_ROLES.includes(role);
export const isSuperAdmin = (role) => SUPER_ADMIN_ROLES.includes(role);
