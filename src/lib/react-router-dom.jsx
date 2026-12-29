"use client";

import { useCallback, useEffect, useMemo, useRef } from "react";
import NextLink from "next/link";
import {
  useParams as useNextParams,
  usePathname,
  useRouter,
  useSearchParams as useNextSearchParams,
} from "next/navigation";
import Loader from "../components/Loader";

export function Link({ to, href, children, ...props }) {
  const nextHref = href ?? to ?? "#";
  return (
    <NextLink href={nextHref} {...props}>
      {children}
    </NextLink>
  );
}

export function Navigate({ to, replace = false }) {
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

export function useNavigate() {
  const router = useRouter();

  return useCallback(
    (to, options = {}) => {
      if (options?.replace) {
        router.replace(to);
        return;
      }

      router.push(to);
    },
    [router]
  );
}

export function useParams() {
  return useNextParams();
}

function appendSearchParams(target, source) {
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

export function useSearchParams() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useNextSearchParams();
  const searchParamsString = searchParams.toString();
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

      appendSearchParams(nextParams, resolved);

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
