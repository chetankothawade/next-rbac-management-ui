"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Loader from "../Loader";

/** Client-side navigation wrapper used by route guards to redirect after mount. */
export default function Redirect({ to, replace = false }) {
  const router = useRouter();

  useEffect(() => {
    if (!to) {
      return;
    }

    if (replace) {
      router.replace(to);
      return;
    }

    router.push(to);
  }, [router, to, replace]);

  return <Loader />;
}
