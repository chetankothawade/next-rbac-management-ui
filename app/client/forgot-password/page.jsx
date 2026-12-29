import ForgotPassword from "@/src/views/client/auth/ForgotPassword";
import ClientPublicPage from "@/src/components/routing/ClientPublicPage";

export const metadata = {
  title: "Client Forgot Password | NACK",
};

export default function ClientForgotPasswordPage() {
  return (
    <ClientPublicPage>
      <ForgotPassword />
    </ClientPublicPage>
  );
}
