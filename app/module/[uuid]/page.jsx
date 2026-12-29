import { Suspense } from "react";
import ListModule from "@/src/views/admin/modules/List";
import AdminProtectedPage from "@/src/components/routing/AdminProtectedPage";
import Loader from "@/src/components/Loader";

export const metadata = {
  title: "Sub Modules | NACK",
};

export default function SubModuleListPage() {
  return (
    <AdminProtectedPage module="Modules" permission="view">
      <Suspense fallback={<Loader />}>
        <ListModule />
      </Suspense>
    </AdminProtectedPage>
  );
}
