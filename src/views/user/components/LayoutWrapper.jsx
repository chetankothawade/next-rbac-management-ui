"use client";

import React from "react";
import { usePathname } from "next/navigation";

import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "../../../components/layout/Footer";
import Loader from "../../../components/Loader";
import RightSidebar from "../../../components/layout/RightSidebar";

import useHeaderShadow from "../../../hooks/useHeaderShadow";
import useLayoutTheme from "../../../hooks/useLayoutTheme";
import useSidebarDismiss from "../../../hooks/useSidebarDismiss";

const LayoutWrapper = ({ children, loading = false }) => {
  const pathname = usePathname();
  const headerClass = useHeaderShadow();
  const { layoutMode, setLayoutMode } = useLayoutTheme();

  useSidebarDismiss(pathname);

  return (
    <>
      <div id="layout-wrapper">
        <Header
          headerClass={headerClass}
          layoutMode={layoutMode}
          onChangeLayoutMode={setLayoutMode}
        />

        <Sidebar />

        <div className="main-content">
          <div className="page-content">
            <div className="container-fluid">
              {loading ? <Loader /> : children}
            </div>
          </div>

          <Footer />
        </div>
      </div>

      <RightSidebar />
    </>
  );
};

export default LayoutWrapper;
