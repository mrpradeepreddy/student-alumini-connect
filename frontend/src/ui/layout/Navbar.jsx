import React, { Fragment, useMemo, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Bell, ChevronDown, GraduationCap, LogOut, Menu, User } from "lucide-react";

import { useAuth } from "../state/auth.jsx";

function classNames(...xs) {
  return xs.filter(Boolean).join(" ");
}

function navForRole(role) {
  // Student explicitly matches spec: Dashboard, AI Matching, Job Board
  if (role === "student") {
    return [
      { to: "/student/dashboard", label: "Dashboard" },
      { to: "/student/ai-matching", label: "AI Matching" },
      { to: "/student/job-board", label: "Job Board" }
    ];
  }
  if (role === "alumni") {
    return [
      { to: "/alumni/dashboard", label: "Dashboard" },
      { to: "/alumni/mentorship-requests", label: "Mentorship Requests" },
      { to: "/alumni/events", label: "Events" }
    ];
  }
  if (role === "faculty") {
    return [
      { to: "/faculty/dashboard", label: "Dashboard" },
      { to: "/faculty/student-tracking", label: "Student Tracking" }
    ];
  }
  if (role === "admin") {
    return [
      { to: "/admin/dashboard", label: "Dashboard" },
      { to: "/admin/users", label: "User Management" },
      { to: "/admin/analytics", label: "Analytics" }
    ];
  }
  return [{ to: "/", label: "Dashboard" }];
}

function NavItem({ to, label, onNavigate }) {
  return (
    <NavLink
      to={to}
      onClick={onNavigate}
      className={({ isActive }) =>
        classNames(
          "relative rounded-xl px-3 py-2 text-sm font-semibold transition",
          "hover:bg-slate-100",
          isActive ? "text-slate-900" : "text-slate-600 hover:text-slate-900"
        )
      }
    >
      {({ isActive }) => (
        <Fragment>
          <span className="relative z-10">{label}</span>
          <span
            className={classNames(
              "absolute inset-x-2 -bottom-[6px] h-0.5 rounded-full bg-slate-900 transition-all",
              isActive ? "opacity-100" : "opacity-0"
            )}
          />
        </Fragment>
      )}
    </NavLink>
  );
}

function AvatarButton({ role, onClick }) {
  const { theme } = useAuth();
  const initials =
    role === "student" ? "ST" : role === "alumni" ? "AL" : role === "faculty" ? "FA" : role === "admin" ? "AD" : "US";
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-xl px-2 py-1.5 text-sm font-semibold text-slate-700 hover:bg-slate-100"
    >
      <div className={classNames("flex h-9 w-9 items-center justify-center rounded-full text-xs font-semibold text-white", theme.avatar)}>
        {initials}
      </div>
      <span className="hidden sm:block capitalize">{role}</span>
      <ChevronDown className="h-4 w-4 text-slate-500" />
    </button>
  );
}

function ProfileDropdown({ open, onClose }) {
  const navigate = useNavigate();
  const auth = useAuth();

  if (!open) return null;

  return (
    <div className="absolute right-0 top-12 z-50 w-64 rounded-2xl bg-white p-2 shadow-sm ring-1 ring-slate-200">
      <div className="px-3 py-2">
        <div className="text-xs font-medium text-slate-500">Signed in as</div>
        <div className="mt-0.5 text-sm font-semibold text-slate-900 capitalize">{auth.role}</div>
      </div>

      <div className="my-1 h-px bg-slate-200" />

      <button
        onClick={() => {
          navigate("/profile");
          onClose();
        }}
        className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
      >
        <span className="inline-flex items-center gap-2">
          <User className="h-4 w-4" /> Profile
        </span>
      </button>

      <button
        onClick={() => {
          auth.logout();
          navigate("/login");
          onClose();
        }}
        className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
      >
        <span className="inline-flex items-center gap-2">
          <LogOut className="h-4 w-4" /> Logout
        </span>
        <span className="text-xs text-slate-400">JWT</span>
      </button>
    </div>
  );
}

export function Navbar({ title, role, notifications = 0 }) {
  const nav = useMemo(() => navForRole(role), [role]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-slate-200 bg-white/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex h-16 max-w-screen-2xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: logo/title */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex items-center justify-center rounded-xl p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
            aria-label="Open navigation"
          >
            <Menu className="h-5 w-5" />
          </button>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-900 text-white">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold text-slate-900">College Alumni Connect</div>
              <div className="text-xs font-medium text-slate-500">{title}</div>
            </div>
          </div>
        </div>

        {/* Center: nav links */}
        <nav className="hidden items-center justify-center gap-1 lg:flex">
          {nav.map((i) => (
            <NavItem key={i.to} to={i.to} label={i.label} />
          ))}
        </nav>

        {/* Right: notifications + profile */}
        <div className="relative flex items-center gap-2">
          <button
            className="relative inline-flex items-center justify-center rounded-xl p-2 text-slate-600 hover:bg-slate-100"
            aria-label="Notifications"
          >
            <Bell className="h-5 w-5" />
            {notifications > 0 ? (
              <span className="absolute -right-0.5 -top-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[11px] font-semibold text-white">
                {notifications}
              </span>
            ) : null}
          </button>

          <div className="relative">
            <AvatarButton
              role={role}
              onClick={() => {
                setProfileOpen((v) => !v);
              }}
            />
            <ProfileDropdown open={profileOpen} onClose={() => setProfileOpen(false)} />
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={classNames("lg:hidden", mobileOpen ? "block" : "hidden")}>
        <div className="border-t border-slate-200 bg-white px-4 py-3 sm:px-6">
          <div className="grid gap-1">
            {nav.map((i) => (
              <NavLink
                key={i.to}
                to={i.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  classNames(
                    "rounded-xl px-3 py-2 text-sm font-semibold transition",
                    isActive ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100"
                  )
                }
              >
                {i.label}
              </NavLink>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}


