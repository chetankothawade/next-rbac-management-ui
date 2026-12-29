"use client";

import Profile from "@/src/views/admin/users/Profile";
import AdminPrivatePage from "@/components/routing/AdminPrivatePage";

export default function UserProfilePage() {
  return (
    <AdminPrivatePage>
      <Profile />
    </AdminPrivatePage>
  );
}
