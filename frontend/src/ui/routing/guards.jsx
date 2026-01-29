import React from "react";
import { Navigate, useLocation } from "react-router-dom";

import { useAuth } from "../state/auth.jsx";

export function RequireAuth({ children }) {
  const auth = useAuth();
  const location = useLocation();

  if (auth.isLoading) {
    return <div className="px-4 py-10 text-sm text-slate-600">Loading session…</div>;
  }

  if (!auth.isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}

export function RequireRole({ role, children }) {
  const auth = useAuth();
  const location = useLocation();

  if (auth.isLoading) {
    return <div className="px-4 py-10 text-sm text-slate-600">Loading session…</div>;
  }

  if (!auth.isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  if (auth.role !== role) {
    // Strict block: user manually navigated to another role route
    const target = auth.role ? `/${auth.role}/dashboard` : "/login";
    return <Navigate to={target} replace />;
  }

  return children;
}







