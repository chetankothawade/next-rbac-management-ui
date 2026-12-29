// src/views/admin/components/LayoutWrapper.jsx
"use client";

import React, { useMemo } from "react";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";

import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "../../../components/layout/Footer";
import Loader from "../../../components/Loader";
import RightSidebar from "../../../components/layout/RightSidebar";

import useHeaderShadow from "../../../hooks/UseHeaderShadow";
import useLayoutTheme from "../../../hooks/UseLayoutTheme";
import usePermissionBootstrap from "../../../hooks/UsePermissionBootstrap";
import useSidebarDismiss from "../../../hooks/UseSidebarDismiss";

const LayoutWrapper = ({ children, loading = false }) => {
  const location = useLocation();

  const authAdmin = useSelector((state) => state.auth.admin);
  const authUser = useSelector((state) => state.auth.user);
  const modulesLoaded = useSelector((state) => state.modules.loaded);
  const accessLoaded = useSelector((state) => state.access.loaded);

  const isClient = useMemo(
    () => /^\/client(\/|$)/.test(location.pathname),
    [location.pathname]
  );

  const userData = isClient ? authUser : authAdmin;
  const token = userData?.token;
  const userUuid = userData?.user?.uuid;

  const headerClass = useHeaderShadow();
  const { layoutMode, setLayoutMode } = useLayoutTheme();

  usePermissionBootstrap({
    token,
    userUuid,
    modulesLoaded,
    accessLoaded,
  });

  useSidebarDismiss(location.pathname);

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
