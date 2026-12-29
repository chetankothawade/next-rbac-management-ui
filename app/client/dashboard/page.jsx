import Dashboard from "@/src/views/client/dashboard/Dashboard";
import ClientPrivatePage from "@/src/components/routing/ClientPrivatePage";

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
