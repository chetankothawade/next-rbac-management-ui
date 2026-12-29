import Login from "@/src/views/user/auth/Login";
import ClientPublicPage from "@/components/routing/ClientPublicPage";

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
