import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthContext = createContext(null);

const API_BASE = import.meta.env.VITE_API_BASE || "http://127.0.0.1:8001";

async function api(path, { token, method = "GET", body } = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {})
    },
    body: body ? JSON.stringify(body) : undefined
  });
  const text = await res.text();
  const data = text ? JSON.parse(text) : null;
  if (!res.ok) {
    const msg = data?.detail || `HTTP ${res.status}`;
    const err = new Error(msg);
    err.status = res.status;
    throw err;
  }
  return data;
}

function roleToTheme(role) {
  switch (role) {
    case "student":
      return { accent: "from-indigo-500 to-purple-600", avatar: "bg-indigo-600" };
    case "alumni":
      return { accent: "from-emerald-500 to-indigo-600", avatar: "bg-emerald-600" };
    case "faculty":
      return { accent: "from-orange-500 to-sky-600", avatar: "bg-orange-600" };
    case "admin":
      return { accent: "from-red-500 to-gray-700", avatar: "bg-red-600" };
    default:
      return { accent: "from-slate-500 to-slate-700", avatar: "bg-slate-600" };
  }
}

const STORAGE_KEY = "alumni_connect_token";

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(STORAGE_KEY) || "");
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(token));

  useEffect(() => {
    let cancelled = false;
    async function load() {
      if (!token) {
        setUser(null);
        setLoading(false);
        return;
      }
      setLoading(true);
      try {
        const me = await api("/users/me", { token });
        if (!cancelled) setUser(me);
      } catch (e) {
        // Token invalid/expired -> clear session
        if (!cancelled) {
          localStorage.removeItem(STORAGE_KEY);
          setToken("");
          setUser(null);
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [token]);

  const value = useMemo(() => {
    const role = user?.role || null;
    return {
      apiBase: API_BASE,
      token,
      user,
      role,
      theme: roleToTheme(role),
      isAuthenticated: Boolean(token && user),
      isLoading: loading,
      async login({ email, password }) {
        const t = await api("/auth/login", { method: "POST", body: { email, password } });
        localStorage.setItem(STORAGE_KEY, t.access_token);
        setToken(t.access_token);
        // user will be loaded by effect
      },
      async signup({ email, password, role, profile }) {
        await api("/auth/register", { method: "POST", body: { email, password, role, profile } });
        await this.login({ email, password });
      },
      logout() {
        localStorage.removeItem(STORAGE_KEY);
        setToken("");
        setUser(null);
      },
      async getProfile() {
        return await api("/users/profile", { token });
      },
      async updateProfile(profile) {
        return await api("/users/profile", { token, method: "PUT", body: profile });
      }
    };
  }, [token, user, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}







