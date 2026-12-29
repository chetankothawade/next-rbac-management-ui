"use client";

import ResetPassword from "@/src/views/admin/auth/ResetPassword";
import AdminPublicPage from "@/components/routing/AdminPublicPage";

export default function ResetPasswordPage() {
  return (
    <AdminPublicPage>
      <ResetPassword />
    </AdminPublicPage>
  );
}
