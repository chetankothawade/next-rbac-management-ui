// src/utils/validation.js

export const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export const passwordPattern = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,128}$/;

export const moduleRoutePattern = /^\/[a-zA-Z0-9\-_/]*$/;

export const isValidPhone = (value = "") => {
  const digits = value.replace(/\D/g, "");
  return digits.length === 10;
};

export const isSafeInternalPath = (url) =>
  typeof url === "string" &&
  url.startsWith("/") &&
  !url.startsWith("//") &&
  !/[\r\n]/.test(url);
