import Create from "@/src/views/admin/users/Create";
import AdminProtectedPage from "@/src/components/routing/AdminProtectedPage";

export const metadata = {
  title: "Create User | NACK",
};

export default function UserCreatePage() {
  return (
    <AdminProtectedPage module="Users" permission="create">
      <Create />
    </AdminProtectedPage>
  );
}
