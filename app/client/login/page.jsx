import Login from "@/src/views/client/auth/Login";
import ClientPublicPage from "@/src/components/routing/ClientPublicPage";

export const metadata = {
  title: "Client Login | NACK",
};

export default function ClientLoginPage() {
  return (
    <ClientPublicPage>
      <Login />
    </ClientPublicPage>
  );
}
