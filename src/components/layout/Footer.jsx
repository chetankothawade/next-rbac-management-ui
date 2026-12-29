import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const siteName = process.env.NEXT_PUBLIC_SITE_NAME || "NACK";

  return (
    <footer className="footer">
      <div className="container-fluid">
        <div className="row align-items-center">
          <div className="col-sm-6">
            © Copyrights {currentYear} {siteName}. All rights reserved.
          </div>
          <div className="col-sm-6 text-end d-none d-sm-block">
            Design &amp; Developed by {siteName}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
