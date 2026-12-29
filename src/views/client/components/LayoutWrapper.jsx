"use client";

import React from "react";
import { usePathname } from "next/navigation";

import Header from "./Header";
import Sidebar from "./Sidebar";
import AppLayoutShell from "../../../components/layout/AppLayoutShell";

import useHeaderShadow from "../../../hooks/useHeaderShadow";
import useLayoutTheme from "../../../hooks/useLayoutTheme";
import useSidebarDismiss from "../../../hooks/useSidebarDismiss";

const LayoutWrapper = ({ children, loading = false }) => {
  const pathname = usePathname();
  const headerClass = useHeaderShadow();
  const { layoutMode, setLayoutMode } = useLayoutTheme();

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
