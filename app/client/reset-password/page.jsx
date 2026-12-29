import { Suspense } from "react";
import ResetPassword from "@/src/views/client/auth/ResetPassword";
import ClientPublicPage from "@/src/components/routing/ClientPublicPage";
import Loader from "@/src/components/Loader";

export const metadata = {
  title: "Client Reset Password | NACK",
};

export default function ClientResetPasswordPage() {
  return (
    <ClientPublicPage>
      <Suspense fallback={<Loader />}>
        <ResetPassword />
      </Suspense>
    </ClientPublicPage>
  );
}
