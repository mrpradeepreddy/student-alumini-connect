import React, { useMemo } from "react";
import { Outlet, useLocation } from "react-router-dom";

import { Navbar } from "./Navbar.jsx";
import { useAuth } from "../state/auth.jsx";

function titleFromPath(pathname) {
  if (pathname.startsWith("/student/ai-matching")) return "AI Mentor Matching";
  if (pathname.startsWith("/student/job-board")) return "Job Board";
  if (pathname.startsWith("/student/dashboard")) return "Student Dashboard";

  if (pathname.startsWith("/alumni/mentorship-requests")) return "Mentorship Requests";
  if (pathname.startsWith("/alumni/events")) return "Events";
  if (pathname.startsWith("/alumni/dashboard")) return "Alumni Dashboard";

  if (pathname.startsWith("/faculty/student-tracking")) return "Student Tracking";
  if (pathname.startsWith("/faculty/dashboard")) return "Faculty Dashboard";

  if (pathname.startsWith("/admin/users")) return "User Management";
  if (pathname.startsWith("/admin/analytics")) return "Analytics";
  if (pathname.startsWith("/admin/dashboard")) return "Admin Dashboard";

  if (pathname.startsWith("/profile")) return "Profile";

  return "Dashboard";
}

export function AppLayout() {
  const { role } = useAuth();
  const location = useLocation();

  const pageTitle = useMemo(() => titleFromPath(location.pathname), [location.pathname]);

  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar role={role} title={pageTitle} notifications={2} />
      <main className="px-4 pt-20 pb-6 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  );
}


