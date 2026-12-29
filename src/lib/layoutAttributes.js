export const DEFAULT_LAYOUT_MODE = "light";
export const MOBILE_SIDEBAR_BREAKPOINT = 1025;

/** Default `<html>` attributes required by the Velzon CSS theme on SSR & client mount. */
export const DEFAULT_LAYOUT_ATTRIBUTES = {
  "data-layout": "vertical",
  "data-topbar": "light",
  "data-sidebar": "light",
  "data-sidebar-size": "lg",
  "data-sidebar-image": "none",
  "data-preloader": "disable",
  "data-layout-mode": DEFAULT_LAYOUT_MODE,
};

/** Clamp stored/requested layout mode values to `"light"` or `"dark"`. */
export function resolveLayoutMode(mode) {
  return mode === "dark" ? "dark" : DEFAULT_LAYOUT_MODE;
}

/** Read the persisted theme mode from `sessionStorage`, falling back to light mode on SSR. */
export function readStoredLayoutMode() {
  if (typeof window === "undefined") {
    return DEFAULT_LAYOUT_MODE;
  }

  return resolveLayoutMode(sessionStorage.getItem("data-layout-mode"));
}

/** Synchronize Velzon theme data-attributes onto `document.documentElement`. */
export function applyLayoutAttributes(overrides = {}) {
  if (typeof document === "undefined") {
    return;
  }

  const nextAttributes = {
    ...DEFAULT_LAYOUT_ATTRIBUTES,
    ...overrides,
  };

  Object.entries(nextAttributes).forEach(([key, value]) => {
    document.documentElement.setAttribute(key, value);
  });
}

/** Close the off-canvas mobile sidebar below `MOBILE_SIDEBAR_BREAKPOINT`. */
export function closeMobileSidebar(resetSize = false) {
  if (typeof window === "undefined" || typeof document === "undefined") {
    return;
  }

  if (window.innerWidth < MOBILE_SIDEBAR_BREAKPOINT) {
    document.body.classList.remove("vertical-sidebar-enable");
    if (resetSize) {
      document.documentElement.setAttribute("data-sidebar-size", "lg");
    }
  }
}

/** Toggle sidebar collapsed/expanded or mobile drawer state across Velzon viewport breakpoints. */
export function toggleSidebarMenu() {
  if (typeof document === "undefined") {
    return;
  }

  const width = document.documentElement.clientWidth;
  const layout = document.documentElement.getAttribute("data-layout");
  const sidebarSize = document.documentElement.getAttribute("data-sidebar-size");

  if (width > 767) {
    document.querySelector(".hamburger-icon")?.classList.toggle("open");
  }

  if (layout === "vertical" || layout === "semibox") {
    if (width > 767 && width < MOBILE_SIDEBAR_BREAKPOINT) {
      document.body.classList.remove("vertical-sidebar-enable");
      document.documentElement.setAttribute(
        "data-sidebar-size",
        sidebarSize === "sm" ? "" : "sm"
      );
    } else if (width >= MOBILE_SIDEBAR_BREAKPOINT) {
      document.body.classList.remove("vertical-sidebar-enable");
      document.documentElement.setAttribute(
        "data-sidebar-size",
        sidebarSize === "lg" ? "sm" : "lg"
      );
    } else {
      document.body.classList.add("vertical-sidebar-enable");
      document.documentElement.setAttribute("data-sidebar-size", "lg");
    }
  }
}
