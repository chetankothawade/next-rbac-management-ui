"use client";

import RoleModuleAccess from "@/src/views/admin/modules/RoleModuleAccess";
import AdminProtectedPage from "@/components/routing/AdminProtectedPage";

export default function RoleModulePermissionPage() {
  return (
    <AdminProtectedPage allowedRoles={["super_admin", "system_admin"]}>
      <RoleModuleAccess />
    </AdminProtectedPage>
  );
}
