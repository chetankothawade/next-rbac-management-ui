import Register from "@/src/views/user/auth/Register";
import ClientPublicPage from "@/components/routing/ClientPublicPage";

export const metadata = {
  title: "Client Register | NACK",
};

export default function ClientRegisterPage() {
  return (
    <ClientPublicPage>
      <Register />
    </ClientPublicPage>
  );
}
