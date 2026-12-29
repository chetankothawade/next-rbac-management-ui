import ForgotPassword from "@/src/views/admin/auth/ForgotPassword";
import AdminPublicPage from "@/components/routing/AdminPublicPage";

export const metadata = {
  title: "Forgot Password | NACK",
};

export default function ForgotPasswordPage() {
  return (
    <AdminPublicPage>
      <ForgotPassword />
    </AdminPublicPage>
  );
}
