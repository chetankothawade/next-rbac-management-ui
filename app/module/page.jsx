import { Suspense } from "react";
import ListModule from "@/src/views/admin/modules/List";
import AdminProtectedPage from "@/src/components/routing/AdminProtectedPage";
import Loader from "@/src/components/Loader";

export const metadata = {
  title: "Modules | NACK",
};

export default function ModuleListPage() {
  return (
    <AdminProtectedPage module="Modules" permission="view">
      <Suspense fallback={<Loader />}>
        <ListModule />
      </Suspense>
    </AdminProtectedPage>
  );
}
