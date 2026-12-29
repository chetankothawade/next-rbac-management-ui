import RegisterSuccess from "@/src/views/client/auth/RegisterSuccess";
import ClientPublicPage from "@/src/components/routing/ClientPublicPage";

export const metadata = {
  title: "Client Registration Successful | NACK",
};

export default function ClientRegisterSuccessPage() {
  return (
    <ClientPublicPage>
      <RegisterSuccess />
    </ClientPublicPage>
  );
}
