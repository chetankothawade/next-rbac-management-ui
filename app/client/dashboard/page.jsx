import Dashboard from "@/src/views/user/dashboard/Dashboard";
import ClientPrivatePage from "@/components/routing/ClientPrivatePage";

export const metadata = {
  title: "Client Dashboard | NACK",
};

export default function ClientDashboardPage() {
  return (
    <ClientPrivatePage>
      <Dashboard />
    </ClientPrivatePage>
  );
}
