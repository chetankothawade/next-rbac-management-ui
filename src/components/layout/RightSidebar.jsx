"use client";

import React, { useEffect } from "react";

const RightSidebar = () => {
  useEffect(() => {
    const scrollFunction = () => {
      const element = document.getElementById("back-to-top");
      if (element) {
        if (
          document.body.scrollTop > 100 ||
          document.documentElement.scrollTop > 100
        ) {
          element.style.display = "block";
        } else {
          element.style.display = "none";
        }
      }
    };

    window.addEventListener("scroll", scrollFunction, { passive: true });
    scrollFunction();

    return () => {
      window.removeEventListener("scroll", scrollFunction);
    };
  }, []);

  const toTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      type="button"
      onClick={toTop}
      className="btn btn-danger btn-icon"
      id="back-to-top"
      aria-label="Back to top"
    >
      <i className="ri-arrow-up-line" aria-hidden="true"></i>
    </button>
  );
};

export default RightSidebar;
