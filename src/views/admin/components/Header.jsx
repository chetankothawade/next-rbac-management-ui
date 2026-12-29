"use client";

import React, { useState } from "react";
import { Dropdown } from "react-bootstrap";
import Link from "next/link";

import { useAuthHandlers } from "../../../hooks/useAuthHandlers";
import { useAuthContext } from "../../../hooks/useAuthContext";

import authService from "../../../services/authService";
import { formatString } from "../../../utils/formatters";
import { isSuperAdmin } from "../../../utils/rbac";
import { toggleSidebarMenu } from "../../../lib/layoutAttributes";
import LightDark from "../../../components/layout/LightDark";

const Header = ({ onChangeLayoutMode, layoutMode, headerClass }) => {
  const { handleLogout } = useAuthHandlers();
  const [loggingOut, setLoggingOut] = useState(false);

  /** Auth Context */
  const {
    authType,
    authUuid,
    authUserName,
    authUserRole,
  } = useAuthContext();

  const userAvatar = "/assets/images/users/avatar.jpg";

  /**
   * Handle logout (admin / client aware)
   */
  const onLogout = async () => {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      const response = await authService.adminLogout(authType);
      handleLogout(response, authType);
    } catch (error) {
      if (process.env.NODE_ENV !== "production") {
        console.error("Logout error:", error);
      }
      setLoggingOut(false);
    }
  };

  return (
    <header id="page-topbar" className={headerClass}>
      <div className="layout-width">
        <div className="navbar-header">

          {/* Sidebar Toggle */}
          <div className="d-flex">
            <button
              onClick={toggleSidebarMenu}
              type="button"
              className="btn btn-sm px-3 fs-16 header-item vertical-menu-btn topnav-hamburger"
              id="topnav-hamburger-icon"
              aria-label="Toggle navigation menu"
            >
              <span className="hamburger-icon">
                <span />
                <span />
                <span />
              </span>
            </button>
          </div>

          <div className="d-flex align-items-center">
            {/* Theme Toggle */}
            <LightDark
              layoutMode={layoutMode}
              onChangeLayoutMode={onChangeLayoutMode}
            />

            {/* User Dropdown */}
            <div className="dropdown ms-sm-3 header-item topbar-user" id="page-header-user-dropdown">
              <Dropdown align="end">
                <Dropdown.Toggle as="button" type="button" className="btn">
                  <span className="d-flex align-items-center">
                    <img
                      src={userAvatar}
                      alt="avatar"
                      className="rounded-circle header-profile-user"
                      width="38"
                      height="38"
                    />
                    <span className="text-start ms-xl-2">
                      <span className="d-xl-inline-block ms-1 fw-medium user-name-text">
                        {authUserName}
                      </span>
                      <span className="d-xl-block ms-1 fs-12 text-muted user-name-sub-text">
                        {formatString(authUserRole)}
                      </span>
                    </span>
                  </span>
                </Dropdown.Toggle>

                <Dropdown.Menu>
                  <h6 className="dropdown-header">
                    Welcome {authUserName}!
                  </h6>

                  {/* Profile */}
                  <Dropdown.Item as={Link} href={`/user/profile/${authUuid}`}>
                    <i className="mdi mdi-account-circle text-muted fs-16 me-1" />
                    Profile
                  </Dropdown.Item>

                  {/* Super Admin only */}
                  {isSuperAdmin(authUserRole) && (
                    <Dropdown.Item as={Link} href="/module/permission">
                      <i className="mdi mdi-shield-key text-muted fs-16 me-1" />
                      Module Access Permissions
                    </Dropdown.Item>
                  )}

                   {/* Super Admin only */}
                  {isSuperAdmin(authUserRole) && (
                    <Dropdown.Item as={Link} href="/module/permission/role">
                      <i className="mdi mdi-shield-lock text-muted fs-16 me-1" />
                      Role Module Access
                    </Dropdown.Item>
                  )}

                  <Dropdown.Divider />

                  {/* Logout */}
                  <Dropdown.Item as="button" onClick={onLogout} disabled={loggingOut}>
                    <i className="mdi mdi-logout text-muted fs-16 me-1" />
                    Logout
                  </Dropdown.Item>
                </Dropdown.Menu>
              </Dropdown>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
};

export default Header;
