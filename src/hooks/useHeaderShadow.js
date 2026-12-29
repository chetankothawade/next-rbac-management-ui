"use client";

import { useEffect, useState } from "react";

/** Track window scroll position (>50px) to toggle the elevated header shadow class. */
export default function useHeaderShadow() {
  const [headerClass, setHeaderClass] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop =
        window.scrollY || document.documentElement.scrollTop || 0;
      setHeaderClass(scrollTop > 50 ? "topbar-shadow" : "");
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return headerClass;
}
