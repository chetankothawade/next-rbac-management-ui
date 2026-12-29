"use client";

import ModuleAccess from "@/src/views/admin/modules/ModuleAccess";
import AdminProtectedPage from "@/components/routing/AdminProtectedPage";

export default function ModulePermissionUserPage() {
  return (
    <AdminProtectedPage allowedRoles={["super_admin", "system_admin"]}>
      <ModuleAccess />
    </AdminProtectedPage>
  );
}
