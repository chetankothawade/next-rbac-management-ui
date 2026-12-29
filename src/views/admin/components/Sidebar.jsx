"use client";

import React, { useState } from 'react';
import SimpleBar from 'simplebar-react';
import * as FeatherIcons from 'react-feather';
import { Collapse, Container, Nav } from 'react-bootstrap';
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import SidebarSkeleton from "../../../components/skeleton/SidebarSkeleton";
import iconNames from "../../../utils/reactFeatherIcons.json";
import { isSafeInternalPath } from "../../../utils/validation";
import { closeMobileSidebar } from "../../../lib/layoutAttributes";

const closeSidebarOnMobile = () => closeMobileSidebar(true);

const iconNameSet = new Set(iconNames);

/** Render a Feather icon component validated against the backend icon allowlist, falling back to Grid. */
const renderIcon = (iconName) => {
  const safeName = iconNameSet.has(iconName) ? iconName : "Grid";
  const IconComponent = FeatherIcons[safeName] || FeatherIcons.Grid;
  return <IconComponent size={20} className="icon-dual" />;
};

/** Render a leaf sidebar navigation link after verifying its path is internal. */
const SimpleMenuItem = ({ mod, pathname }) => {
  const safeUrl = isSafeInternalPath(mod.url) ? mod.url : "#";

  return (
    <li className="nav-item">
      <Link
        href={safeUrl}
        onClick={closeSidebarOnMobile}
        className={`nav-link menu-link d-flex align-items-center 
      ${safeUrl !== "#" && pathname.includes(safeUrl) ? "active" : ""}`}
      >
        {renderIcon(mod.icon)}
        <span className="ms-1">{mod.name}</span>
      </Link>
    </li>
  );
};

/** Render an expandable parent menu item and its child navigation links. */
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
          {mod.children.map((child) => {
            const safeChildUrl = isSafeInternalPath(child.url) ? child.url : "#";
            return (
              <Nav.Item key={child.id}>
                <Nav.Link
                  as={Link}
                  onClick={closeSidebarOnMobile}
                  href={safeChildUrl}
                  className={pathname === safeChildUrl ? "active" : ""}
                >
                  {child.name}
                </Nav.Link>
              </Nav.Item>
            );
          })}
        </Nav>
      </div>
    </Collapse>
  </li>
);

/** Admin navigation sidebar backed by the user's authorized Redux module tree. */
const Sidebar = () => {
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState(null);
  const list = useSelector((state) => state.modules.list);
  const loading = useSelector((state) => state.modules.loading);

  return (
    <>
      <div className="app-menu navbar-menu">
        <div className="navbar-brand-box">
          <Link href="/dashboard" className="logo" aria-label="NACK Dashboard">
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
            {loading ? (
              <SidebarSkeleton count={list?.length || 7} />
            ) : (
              <ul className="navbar-nav" id="navbar-nav">
                {list.map((mod) => {
                  if (!mod.children || mod.children.length === 0) {
                    return <SimpleMenuItem key={mod.id} mod={mod} pathname={pathname} />;
                  } else {
                    return (
                      <CollapsibleMenuItem
                        key={mod.id}
                        mod={mod}
                        openMenu={openMenu}
                        setOpenMenu={setOpenMenu}
                        pathname={pathname}
                      />
                    );
                  }
                })}
              </ul>
            )}
          </Container>
        </SimpleBar>

        <div className="sidebar-background"></div>
      </div>
      <div className="vertical-overlay"></div>
    </>
  );
};

export default Sidebar;
