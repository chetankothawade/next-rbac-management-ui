"use client";

import Register from "@/src/views/admin/auth/Register";
import AdminPublicPage from "@/components/routing/AdminPublicPage";

export default function RegisterPage() {
  return (
    <AdminPublicPage>
      <Register />
    </AdminPublicPage>
  );
}
