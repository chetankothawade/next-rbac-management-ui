"use client";

import EditModule from "@/src/views/admin/modules/Edit";
import AdminProtectedPage from "@/components/routing/AdminProtectedPage";

export default function ModuleEditPage() {
  return (
    <AdminProtectedPage module="Modules" permission="edit">
      <EditModule />
    </AdminProtectedPage>
  );
}
