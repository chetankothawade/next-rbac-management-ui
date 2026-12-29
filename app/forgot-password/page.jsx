"use client";

import ForgotPassword from "@/src/views/admin/auth/ForgotPassword";
import AdminPublicPage from "@/components/routing/AdminPublicPage";

export default function ForgotPasswordPage() {
  return (
    <AdminPublicPage>
      <ForgotPassword />
    </AdminPublicPage>
  );
}
