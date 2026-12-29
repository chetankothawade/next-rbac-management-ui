export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Require at least 1 digit, 1 lowercase letter, and 1 uppercase letter (8–128 chars). */
export const passwordPattern = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,128}$/;

export const moduleRoutePattern = /^\/[a-zA-Z0-9\-_/]*$/;

/** Validate US-style 10-digit phone numbers after stripping non-digit characters. */
export const isValidPhone = (value = "") => {
  const digits = value.replace(/\D/g, "");
  return digits.length === 10;
};

/**
 * Guard against open redirects and protocol-relative URLs (e.g., `//evil.com`)
 * when rendering dynamic sidebar navigation links.
 */
export const isSafeInternalPath = (url) =>
  typeof url === "string" &&
  url.startsWith("/") &&
  !url.startsWith("//") &&
  !/[\r\n]/.test(url);
