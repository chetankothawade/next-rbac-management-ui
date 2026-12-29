import { Suspense } from "react";
import View from "@/src/views/admin/users/View";
import AdminProtectedPage from "@/src/components/routing/AdminProtectedPage";
import Loader from "@/src/components/Loader";

export const metadata = {
  title: "View User | NACK",
};

export default function UserViewPage() {
  return (
    <AdminProtectedPage module="Users" permission="view">
      <Suspense fallback={<Loader />}>
        <View />
      </Suspense>
    </AdminProtectedPage>
  );
}
