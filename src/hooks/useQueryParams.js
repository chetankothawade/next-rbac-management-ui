"use client";

import { useCallback, useEffect, useMemo, useRef } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

function appendQueryParams(target, source) {
  if (!source) {
    return;
  }

  if (source instanceof URLSearchParams) {
    source.forEach((value, key) => {
      if (value !== "") {
        target.set(key, value);
      }
    });
    return;
  }

  if (Array.isArray(source)) {
    source.forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        target.set(key, String(value));
      }
    });
    return;
  }

  Object.entries(source).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      target.set(key, String(value));
    }
  });
}

/**
 * Manage readable/writable URL query parameters on Next.js App Router pages,
 * mirroring the `[searchParams, setSearchParams]` tuple used by table views.
 */
export default function useQueryParams() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const searchParamsString = searchParams.toString();
  // Keep latest query string in a ref so functional updates see current params without re-creating setSearchParams
  const searchParamsRef = useRef(searchParamsString);

  useEffect(() => {
    searchParamsRef.current = searchParamsString;
  }, [searchParamsString]);

  const currentParams = useMemo(
    () => new URLSearchParams(searchParamsString),
    [searchParamsString]
  );

  const setSearchParams = useCallback(
    (nextInit, options = {}) => {
      const base = new URLSearchParams(searchParamsRef.current);
      const resolved =
        typeof nextInit === "function" ? nextInit(base) : nextInit;
      const nextParams = new URLSearchParams();

      appendQueryParams(nextParams, resolved);

      const query = nextParams.toString();
      const href = query ? `${pathname}?${query}` : pathname;

      if (options?.replace) {
        router.replace(href);
        return;
      }

      router.push(href);
    },
    [router, pathname]
  );

  return [currentParams, setSearchParams];
}
