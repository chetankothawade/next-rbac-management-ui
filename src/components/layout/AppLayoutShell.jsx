"use client";

import Footer from "./Footer";
import Loader from "../Loader";
import RightSidebar from "./RightSidebar";

export default function AppLayoutShell({
  header,
  sidebar,
  loading = false,
  children,
}) {
  return (
    <>
      <div id="layout-wrapper">
        {header}
        {sidebar}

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
}
