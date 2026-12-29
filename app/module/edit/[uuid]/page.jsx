import { Suspense } from "react";
import EditModule from "@/src/views/admin/modules/Edit";
import AdminProtectedPage from "@/src/components/routing/AdminProtectedPage";
import Loader from "@/src/components/Loader";

export const metadata = {
  title: "Edit Module | NACK",
};

export default function ModuleEditPage() {
  return (
    <AdminProtectedPage module="Modules" permission="edit">
      <Suspense fallback={<Loader />}>
        <EditModule />
      </Suspense>
    </AdminProtectedPage>
  );
}
