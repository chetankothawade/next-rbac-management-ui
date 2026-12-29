import { Suspense } from "react";
import Profile from "@/src/views/admin/users/Profile";
import AdminPrivatePage from "@/src/components/routing/AdminPrivatePage";
import Loader from "@/src/components/Loader";

export const metadata = {
  title: "User Profile | NACK",
};

export default function UserProfilePage() {
  return (
    <AdminPrivatePage>
      <Suspense fallback={<Loader />}>
        <Profile />
      </Suspense>
    </AdminPrivatePage>
  );
}
