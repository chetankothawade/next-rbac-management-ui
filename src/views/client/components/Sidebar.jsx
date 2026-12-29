"use client";

import React, { useState } from "react";
import SimpleBar from "simplebar-react";
import {
  Home,
  Grid,
  Users,
  Book,
  FileText,
  User,
  Monitor,
  Target,
  List,
} from "react-feather";
import { Collapse, Container, Nav } from "react-bootstrap";
import Link from "next/link";
import { usePathname } from "next/navigation";

/* ===============================
   Static Sidebar Data (JSON)
================================ */
const MENU_LIST = [
  {
    id: 1,
    name: "Dashboard",
    url: "/client/dashboard",
    icon: "Home",
    children: [],
  },
];

/* ===============================
   Helpers
================================ */
import { closeMobileSidebar } from "../../../lib/layoutAttributes";

const closeSidebarOnMobile = () => closeMobileSidebar(true);

/* ===============================
   Icon Factory
================================ */
const iconMap = {
  Home,
  Users,
  User,
  Book,
  Grid,
  FileText,
  Monitor,
  Target,
  List,
};

const renderIcon = (iconName) => {
  const IconComponent = iconMap[iconName] || Grid;
  return <IconComponent size={20} className="icon-dual" />;
};

/* ===============================
   Menu Components
================================ */
const SimpleMenuItem = ({ mod, pathname }) => (
  <li className="nav-item">
    <Link
      href={mod.url}
      onClick={closeSidebarOnMobile}
      className={`nav-link menu-link d-flex align-items-center 
        ${pathname.includes(mod.url) ? "active" : ""}`}
    >
      {renderIcon(mod.icon)}
      <span className="ms-1">{mod.name}</span>
    </Link>
  </li>
);

const CollapsibleMenuItem = ({ mod, openMenu, setOpenMenu, pathname }) => (
  <li className="nav-item">
    <a
      href="#"
      className={`nav-link menu-link d-flex align-items-center ${openMenu === mod.id ? "" : "collapsed"}`}
      onClick={(e) => {
        e.preventDefault();
        setOpenMenu(openMenu === mod.id ? null : mod.id);
      }}
      role="button"
      aria-controls={`submenu-${mod.id}`}
      aria-expanded={openMenu === mod.id ? "true" : "false"}
    >
      {renderIcon(mod.icon)}
      <span className="ms-2">{mod.name}</span>
    </a>

    <Collapse in={openMenu === mod.id}>
      <div id={`submenu-${mod.id}`} className="menu-dropdown">
        <Nav className="nav-sm flex-column">
          {mod.children.map((child) => (
            <Nav.Item key={child.id}>
              <Nav.Link
                as={Link}
                href={child.url}
                onClick={closeSidebarOnMobile}
                className={pathname === child.url ? "active" : ""}
              >
                {child.name}
              </Nav.Link>
            </Nav.Item>
          ))}
        </Nav>
      </div>
    </Collapse>
  </li>
);

/* ===============================
   Main Sidebar
================================ */
const Sidebar = () => {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState(null);

  return (
    <>
      <div className="app-menu navbar-menu">
        <div className="navbar-brand-box">
          <Link href="/client/dashboard" className="logo" aria-label="NACK Client Dashboard">
            <span className="logo-sm">
              <img src="/assets/images/logo-sm.png" alt="NACK" height={40} />
            </span>
            <span className="logo-lg">
              <img src="/assets/images/logo-light.png" alt="NACK" height={40} />
            </span>
          </Link>
        </div>

        <SimpleBar id="scrollbar" className="h-100">
          <Container fluid>
            <ul className="navbar-nav" id="navbar-nav">
              {MENU_LIST.map((mod) =>
                !mod.children?.length ? (
                  <SimpleMenuItem
                    key={mod.id}
                    mod={mod}
                    pathname={pathname}
                  />
                ) : (
                  <CollapsibleMenuItem
                    key={mod.id}
                    mod={mod}
                    openMenu={openMenu}
                    setOpenMenu={setOpenMenu}
                    pathname={pathname}
                  />
                )
              )}
            </ul>
          </Container>
        </SimpleBar>

        <div className="sidebar-background"></div>
      </div>
      <div className="vertical-overlay"></div>
    </>
  );
};

export default Sidebar;
