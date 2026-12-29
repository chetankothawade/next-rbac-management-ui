"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, reset }) {
  useEffect(() => {
    if (process.env.NODE_ENV !== "production") {
      console.error("Route error:", error);
    }
  }, [error]);

  return (
    <div className="auth-page-wrapper py-5 d-flex justify-content-center align-items-center min-vh-100">
      <div className="auth-page-content overflow-hidden p-0">
        <div className="container-fluid">
          <div className="row justify-content-center">
            <div className="col-xl-5 text-center">
              <div className="error-500 position-relative">
                <img
                  src="/assets/images/error500.png"
                  alt="Application Error"
                  className="img-fluid error-500-img error-img"
                />
                <h1 className="title text-primary">500</h1>
              </div>
              <div>
                <h4>Something went wrong</h4>
                <p className="text-muted w-75 mx-auto">
                  An unexpected error occurred while rendering this page.
                </p>
                <div className="d-flex justify-content-center gap-2">
                  <button
                    type="button"
                    onClick={() => reset()}
                    className="btn btn-primary"
                  >
                    Try Again
                  </button>
                  <Link href="/dashboard" className="btn btn-outline-secondary">
                    Back to Home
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
