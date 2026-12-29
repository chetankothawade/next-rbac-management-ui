export const DEFAULT_LAYOUT_MODE = "light";
export const MOBILE_SIDEBAR_BREAKPOINT = 1025;

export const DEFAULT_LAYOUT_ATTRIBUTES = {
  "data-layout": "vertical",
  "data-topbar": "light",
  "data-sidebar": "light",
  "data-sidebar-size": "lg",
  "data-sidebar-image": "none",
  "data-preloader": "disable",
  "data-layout-mode": DEFAULT_LAYOUT_MODE,
};

export function resolveLayoutMode(mode) {
  return mode === "dark" ? "dark" : DEFAULT_LAYOUT_MODE;
}

export function readStoredLayoutMode() {
  if (typeof window === "undefined") {
    return DEFAULT_LAYOUT_MODE;
  }

  return resolveLayoutMode(sessionStorage.getItem("data-layout-mode"));
}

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
