import RegisterSuccess from "@/src/views/user/auth/RegisterSuccess";
import ClientPublicPage from "@/components/routing/ClientPublicPage";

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
