import RegisterSuccess from "@/src/views/admin/auth/RegisterSuccess";
import AdminPublicPage from "@/src/components/routing/AdminPublicPage";

export const metadata = {
  title: "Registration Successful | NACK",
};

export default function RegisterSuccessPage() {
  return (
    <AdminPublicPage>
      <RegisterSuccess />
    </AdminPublicPage>
  );
}
