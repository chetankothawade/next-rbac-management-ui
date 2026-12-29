import { Suspense } from "react";
import ModuleAccess from "@/src/views/admin/modules/ModuleAccess";
import AdminProtectedPage from "@/src/components/routing/AdminProtectedPage";
import Loader from "@/src/components/Loader";

export const metadata = {
  title: "Module Access Permissions | NACK",
};

export default function ModulePermissionPage() {
  return (
    <AdminProtectedPage allowedRoles={["super_admin", "system_admin"]}>
      <Suspense fallback={<Loader />}>
        <ModuleAccess />
      </Suspense>
    </AdminProtectedPage>
  );
}
