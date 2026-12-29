import Register from "@/src/views/admin/auth/Register";
import AdminPublicPage from "@/src/components/routing/AdminPublicPage";

export const metadata = {
  title: "Register | NACK",
};

export default function RegisterPage() {
  return (
    <AdminPublicPage>
      <Register />
    </AdminPublicPage>
  );
}
