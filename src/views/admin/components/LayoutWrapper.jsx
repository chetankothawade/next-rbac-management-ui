"use client";

import React from "react";
import { useSelector } from "react-redux";
import { usePathname } from "next/navigation";

import Header from "./Header";
import Sidebar from "./Sidebar";
import AppLayoutShell from "../../../components/layout/AppLayoutShell";

import useHeaderShadow from "../../../hooks/useHeaderShadow";
import useLayoutTheme from "../../../hooks/useLayoutTheme";
import usePermissionBootstrap from "../../../hooks/usePermissionBootstrap";
import useSidebarDismiss from "../../../hooks/useSidebarDismiss";

const LayoutWrapper = ({ children, loading = false }) => {
  const pathname = usePathname();
  const isClient = /^\/client(\/|$)/.test(pathname);

  const userData = useSelector((state) =>
    isClient ? state.auth.user : state.auth.admin
  );
  const modulesLoaded = useSelector((state) => state.modules.loaded);
  const modulesLoading = useSelector((state) => state.modules.loading);
  const accessLoaded = useSelector((state) => state.access.loaded);
  const accessLoading = useSelector((state) => state.access.loading);

  const token = userData?.token;
  const userUuid = userData?.user?.uuid;

  const headerClass = useHeaderShadow();
  const { layoutMode, setLayoutMode } = useLayoutTheme();

  usePermissionBootstrap({
    token,
    userUuid,
    modulesLoaded,
    modulesLoading,
    accessLoaded,
    accessLoading,
  });

  useSidebarDismiss(pathname);

  return (
    <AppLayoutShell
      loading={loading}
      header={
        <Header
          headerClass={headerClass}
          layoutMode={layoutMode}
          onChangeLayoutMode={setLayoutMode}
        />
      }
      sidebar={<Sidebar />}
    >
      {children}
    </AppLayoutShell>
  );
};

export default LayoutWrapper;
