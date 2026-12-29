import React from "react";
import Redirect from "./routing/Redirect";

// Client-side route guard for presentation only.
// Real authentication and authorization must still be enforced by the API/server.
export function PrivateRoute({ element, isAuthenticated, redirectTo }) {
  return isAuthenticated ? element : <Redirect to={redirectTo} replace />;
}
