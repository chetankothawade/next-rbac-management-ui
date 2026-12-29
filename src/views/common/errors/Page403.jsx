"use client";

import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Page403() {
  const isClientOnly = useSelector(
    (state) => Boolean(state.auth?.user?.token) && !state.auth?.admin?.token
  );
  const homePath = isClientOnly ? "/client/dashboard" : "/dashboard";

  return (
    <div className="auth-page-wrapper py-5 d-flex justify-content-center align-items-center min-vh-100">
      <div className="auth-page-content overflow-hidden p-0">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-xl-7 col-lg-8">
              <div className="text-center">
                <div className="mt-3">
                  <h3 className="text-uppercase">Page 403 | Forbidden</h3>
                  <p className="text-muted mb-4">Access Denied.</p>
                  <Link to={homePath} className="btn btn-primary w-sm">
                    <i className="mdi mdi-home me-1" />
                    Back to home
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Page403;
