import Dashboard from "@/src/views/admin/dashboard/Dashboard";
import AdminPrivatePage from "@/src/components/routing/AdminPrivatePage";

export const metadata = {
  title: "Dashboard | NACK",
};

export default function DashboardPage() {
  return (
    <AdminPrivatePage>
      <Dashboard />
    </AdminPrivatePage>
  );
}
