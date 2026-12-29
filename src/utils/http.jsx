// src/utils/http.jsx
import axios from "axios";

const baseURL = process.env.NEXT_PUBLIC_API_BASE_URL;

if (!baseURL && process.env.NODE_ENV !== "production") {
  console.warn("NEXT_PUBLIC_API_BASE_URL is not configured.");
}

const http = axios.create({
  baseURL,
  withCredentials: true,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

export default http;
