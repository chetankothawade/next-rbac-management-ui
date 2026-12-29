import { Suspense } from "react";
import List from "@/src/views/admin/users/List";
import AdminProtectedPage from "@/src/components/routing/AdminProtectedPage";
import Loader from "@/src/components/Loader";

export const metadata = {
  title: "Users | NACK",
};

export default function UserListPage() {
  return (
    <AdminProtectedPage module="Users" permission="view">
      <Suspense fallback={<Loader />}>
        <List />
      </Suspense>
    </AdminProtectedPage>
  );
}
