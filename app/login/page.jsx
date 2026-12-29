import Login from "@/src/views/admin/auth/Login";
import AdminPublicPage from "@/src/components/routing/AdminPublicPage";

export const metadata = {
  title: "Admin Login | NACK",
};

export default function LoginPage() {
  return (
    <AdminPublicPage>
      <Login />
    </AdminPublicPage>
  );
}
