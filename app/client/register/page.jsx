"use client";

import Register from "@/src/views/user/auth/Register";
import ClientPublicPage from "@/components/routing/ClientPublicPage";

export default function ClientRegisterPage() {
  return (
    <ClientPublicPage>
      <Register />
    </ClientPublicPage>
  );
}
