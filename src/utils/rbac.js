export const ADMIN_ROLES = ["admin", "super_admin", "system_admin", "editor"];
export const SUPER_ADMIN_ROLES = ["super_admin", "system_admin"];

/** Return true when the role belongs to the admin portal namespace. */
export const isAdminRole = (role) => ADMIN_ROLES.includes(role);

/** Return true when the role bypasses granular module permission checks. */
export const isSuperAdmin = (role) => SUPER_ADMIN_ROLES.includes(role);
