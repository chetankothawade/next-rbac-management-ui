import { Suspense } from "react";
import CreateModule from "@/src/views/admin/modules/Create";
import AdminProtectedPage from "@/src/components/routing/AdminProtectedPage";
import Loader from "@/src/components/Loader";

export const metadata = {
  title: "Create Module | NACK",
};

export default function ModuleCreatePage() {
  return (
    <AdminProtectedPage module="Modules" permission="create">
      <Suspense fallback={<Loader />}>
        <CreateModule />
      </Suspense>
    </AdminProtectedPage>
  );
}
