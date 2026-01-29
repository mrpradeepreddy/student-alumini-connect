import React from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";

import { AppLayout } from "./layout/AppLayout.jsx";
import { AdminDashboard } from "./roles/admin/AdminDashboard.jsx";
import { AdminUserManagement } from "./roles/admin/AdminUserManagement.jsx";
import { AlumniDashboard } from "./roles/alumni/AlumniDashboard.jsx";
import { AlumniEvents } from "./roles/alumni/Events.jsx";
import { AlumniMentorshipRequests } from "./roles/alumni/MentorshipRequests.jsx";
import { FacultyDashboard } from "./roles/faculty/FacultyDashboard.jsx";
import { FacultyStudentTracking } from "./roles/faculty/FacultyStudentTracking.jsx";
import { AIMatchingView } from "./roles/student/AIMatchingView.jsx";
import { StudentDashboard } from "./roles/student/StudentDashboard.jsx";
import { StudentJobBoard } from "./roles/student/StudentJobBoard.jsx";
import { LoginPage } from "./pages/Login.jsx";
import { ProfilePage } from "./pages/Profile.jsx";
import { SignupPage } from "./pages/Signup.jsx";
import { RequireAuth, RequireRole } from "./routing/guards.jsx";
import { AuthProvider, useAuth } from "./state/auth.jsx";

function HomeRouter() {
  const auth = useAuth();
  if (!auth.isAuthenticated) return <Navigate to="/login" replace />;
  return <Navigate to={`/${auth.role}/dashboard`} replace />;
}

export function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />

          {/* Protected app shell */}
          <Route
            element={
              <RequireAuth>
                <AppLayout />
              </RequireAuth>
            }
          >
            <Route index element={<HomeRouter />} />

            <Route
              path="/profile"
              element={
                <RequireAuth>
                  <ProfilePage />
                </RequireAuth>
              }
            />

            <Route
              path="/student/dashboard"
              element={
                <RequireRole role="student">
                  <StudentDashboard />
                </RequireRole>
              }
            />
            <Route
              path="/student/ai-matching"
              element={
                <RequireRole role="student">
                  <AIMatchingView />
                </RequireRole>
              }
            />
            <Route
              path="/student/job-board"
              element={
                <RequireRole role="student">
                  <StudentJobBoard />
                </RequireRole>
              }
            />

            <Route
              path="/alumni/dashboard"
              element={
                <RequireRole role="alumni">
                  <AlumniDashboard />
                </RequireRole>
              }
            />
            <Route
              path="/alumni/mentorship-requests"
              element={
                <RequireRole role="alumni">
                  <AlumniMentorshipRequests />
                </RequireRole>
              }
            />
            <Route
              path="/alumni/events"
              element={
                <RequireRole role="alumni">
                  <AlumniEvents />
                </RequireRole>
              }
            />

            <Route
              path="/faculty/dashboard"
              element={
                <RequireRole role="faculty">
                  <FacultyDashboard />
                </RequireRole>
              }
            />
            <Route
              path="/faculty/student-tracking"
              element={
                <RequireRole role="faculty">
                  <FacultyStudentTracking />
                </RequireRole>
              }
            />

            <Route
              path="/admin/dashboard"
              element={
                <RequireRole role="admin">
                  <AdminDashboard />
                </RequireRole>
              }
            />
            <Route
              path="/admin/users"
              element={
                <RequireRole role="admin">
                  <AdminUserManagement />
                </RequireRole>
              }
            />
            <Route
              path="/admin/analytics"
              element={
                <RequireRole role="admin">
                  <AdminDashboard />
                </RequireRole>
              }
            />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}


