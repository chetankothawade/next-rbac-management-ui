import { Suspense } from "react";
import ListActivityLogs from "@/src/views/admin/activityLogs/List";
import AdminProtectedPage from "@/src/components/routing/AdminProtectedPage";
import Loader from "@/src/components/Loader";

export const metadata = {
  title: "Activity Logs | NACK",
};

export default function ActivityLogsPage() {
  return (
    <AdminProtectedPage module="Activity Logs" permission="view">
      <Suspense fallback={<Loader />}>
        <ListActivityLogs />
      </Suspense>
    </AdminProtectedPage>
  );
}
