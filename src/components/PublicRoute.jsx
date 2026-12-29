import React from "react";
import Redirect from "./routing/Redirect";

export function PublicRoute({ element, isAuthenticated, redirectTo }) {
  return isAuthenticated ? <Redirect to={redirectTo} replace /> : element;
}
