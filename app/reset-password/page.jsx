import { Suspense } from "react";
import ResetPassword from "@/src/views/admin/auth/ResetPassword";
import AdminPublicPage from "@/src/components/routing/AdminPublicPage";
import Loader from "@/src/components/Loader";

export const metadata = {
  title: "Reset Password | NACK",
};

export default function ResetPasswordPage() {
  return (
    <AdminPublicPage>
      <Suspense fallback={<Loader />}>
        <ResetPassword />
      </Suspense>
    </AdminPublicPage>
  );
}
