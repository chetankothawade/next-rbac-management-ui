import { Suspense } from "react";
import Edit from "@/src/views/admin/users/Edit";
import AdminProtectedPage from "@/src/components/routing/AdminProtectedPage";
import Loader from "@/src/components/Loader";

export const metadata = {
  title: "Edit User | NACK",
};

export default function UserEditPage() {
  return (
    <AdminProtectedPage module="Users" permission="edit">
      <Suspense fallback={<Loader />}>
        <Edit />
      </Suspense>
    </AdminProtectedPage>
  );
}
