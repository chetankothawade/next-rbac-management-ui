"use client";

import ForgotPassword from "@/src/views/user/auth/ForgotPassword";
import ClientPublicPage from "@/components/routing/ClientPublicPage";

export default function ClientForgotPasswordPage() {
  return (
    <ClientPublicPage>
      <ForgotPassword />
    </ClientPublicPage>
  );
}
