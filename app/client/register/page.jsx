import Register from "@/src/views/client/auth/Register";
import ClientPublicPage from "@/src/components/routing/ClientPublicPage";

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
