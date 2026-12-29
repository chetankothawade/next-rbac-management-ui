import { Suspense } from "react";
import ViewModule from "@/src/views/admin/modules/View";
import AdminProtectedPage from "@/src/components/routing/AdminProtectedPage";
import Loader from "@/src/components/Loader";

export const metadata = {
  title: "View Module | NACK",
};

export default function ModuleViewPage() {
  return (
    <AdminProtectedPage module="Modules" permission="view">
      <Suspense fallback={<Loader />}>
        <ViewModule />
      </Suspense>
    </AdminProtectedPage>
  );
}
