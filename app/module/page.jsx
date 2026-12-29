"use client";

import ListModule from "@/src/views/admin/modules/List";
import AdminProtectedPage from "@/components/routing/AdminProtectedPage";

export default function ModuleListPage() {
  return (
    <AdminProtectedPage module="Modules" permission="view">
      <ListModule />
    </AdminProtectedPage>
  );
}
