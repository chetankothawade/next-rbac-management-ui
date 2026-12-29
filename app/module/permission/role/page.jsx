import RoleModuleAccess from "@/src/views/admin/modules/RoleModuleAccess";
import AdminProtectedPage from "@/src/components/routing/AdminProtectedPage";

export const metadata = {
  title: "Role Module Access | NACK",
};

export default function RoleModulePermissionPage() {
  return (
    <AdminProtectedPage allowedRoles={["super_admin", "system_admin"]}>
      <RoleModuleAccess />
    </AdminProtectedPage>
  );
}
