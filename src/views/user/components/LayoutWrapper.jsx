// src/views/user/components/LayoutWrapper.jsx
"use client";

import React from "react";
import { useLocation } from "react-router-dom";

import Header from "./Header";
import Sidebar from "./Sidebar";
import Footer from "../../../components/layout/Footer";
import Loader from "../../../components/Loader";
import RightSidebar from "../../../components/layout/RightSidebar";

import useHeaderShadow from "../../../hooks/UseHeaderShadow";
import useLayoutTheme from "../../../hooks/UseLayoutTheme";
import useSidebarDismiss from "../../../hooks/UseSidebarDismiss";

const LayoutWrapper = ({ children, loading = false }) => {
  const location = useLocation();
  const headerClass = useHeaderShadow();
  const { layoutMode, setLayoutMode } = useLayoutTheme();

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
