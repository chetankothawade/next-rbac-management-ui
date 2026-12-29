// src/utils/helpers.jsx

/**
 * AUTH / SECURITY HELPERS
 */
export const SUPER_ADMIN_ROLES = ["super_admin", "system_admin"];

export const isSuperAdmin = (role) => SUPER_ADMIN_ROLES.includes(role);

export const isSafeInternalPath = (url) =>
  typeof url === "string" &&
  url.startsWith("/") &&
  !url.startsWith("//") &&
  !/[\r\n]/.test(url);

/**
 * PHONE HELPERS
 */
export const formatPhone = (value = "") => {
  const digits = value.replace(/\D/g, "");

  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}-${digits.slice(3)}`;
  return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
};

export const isValidPhone = (value = "") => {
  const digits = value.replace(/\D/g, "");
  return digits.length === 10;
};

/**
 * VALIDATION HELPERS
 */
export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const passwordPattern = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,128}$/;

export const moduleRoutePattern = /^\/[a-zA-Z0-9\-_/]*$/;

/**
 * GENERAL FORMATTERS
 */
// Replace _ with space & ucfirst each word
export const formatString = (str = "") => {
  return str
    .split("_")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
};

/**
 * DATE & TIME HELPERS
 */
export const formatDateDDMMYYYY = (date) => {
  if (!date) return "";
  const d = new Date(date);
  if (isNaN(d)) return "";

  const day = String(d.getDate()).padStart(2, "0");
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const year = d.getFullYear();

  return `${day}/${month}/${year}`;
};

export const formatTime12 = (time) => {
  const d = new Date(time);
  if (isNaN(d)) return "";

  let hours = d.getHours();
  const minutes = String(d.getMinutes()).padStart(2, "0");

  const ampm = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;

  return `${String(hours).padStart(2, "0")}:${minutes} ${ampm}`;
};

export const formatDateTimeDDMMYYYY_12H = (datetime) => {
  if (!datetime) return "";
  const d = new Date(datetime);
  if (isNaN(d)) return "";

  const date = formatDateDDMMYYYY(d);
  const time = formatTime12(d);

  return `${date} ${time}`;
};
