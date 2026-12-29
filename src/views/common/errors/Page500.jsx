"use client";

import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function Page500() {
  const isClientOnly = useSelector(
    (state) => Boolean(state.auth?.user?.token) && !state.auth?.admin?.token
  );
  const homePath = isClientOnly ? "/client/dashboard" : "/dashboard";

  return (
    <div className="auth-page-wrapper py-5 d-flex justify-content-center align-items-center min-vh-100">
      <div className="auth-page-content overflow-hidden p-0">
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-xl-4 text-center">
              <div className="error-500 position-relative">
                <img
                  src="/assets/images/error500.png"
                  alt="500 Server Error"
                  className="img-fluid error-500-img error-img"
                />
                <h1 className="title text-primary">500</h1>
              </div>
              <div>
                <h4>Internal Server Error!</h4>
                <p className="text-muted w-75 mx-auto">
                  Server Error 500. We're not exactly sure what happened, but our
                  servers say something is wrong.
                </p>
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
  );
}

export default Page500;
