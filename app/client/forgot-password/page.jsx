import ForgotPassword from "@/src/views/user/auth/ForgotPassword";
import ClientPublicPage from "@/components/routing/ClientPublicPage";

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
