import React, { useState } from "react";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { Chrome } from "lucide-react";

import { Button } from "../components/Button.jsx";
import { useAuth } from "../state/auth.jsx";

function Field({ label, children }) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      <div className="mt-1">{children}</div>
    </label>
  );
}

export function LoginPage() {
  const auth = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const from = location.state?.from?.pathname || "/";

  if (auth.isAuthenticated) return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto flex min-h-screen max-w-md items-center px-4">
        <div className="w-full rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="text-2xl font-semibold text-slate-900">Login</div>
          <div className="mt-1 text-sm text-slate-600">Sign in to access your role dashboard.</div>

          {error ? (
            <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">{error}</div>
          ) : null}

          <div className="mt-5 space-y-3">
            <Field label="Email">
              <input
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@college.edu"
                autoComplete="email"
              />
            </Field>
            <Field label="Password">
              <input
                type="password"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                autoComplete="current-password"
              />
            </Field>
          </div>

          <div className="mt-5 space-y-2">
            <Button
              className="w-full"
              disabled={loading || !email || password.length < 8}
              onClick={async () => {
                setError("");
                setLoading(true);
                try {
                  await auth.login({ email, password });
                  navigate(from, { replace: true });
                } catch (e) {
                  setError(e.message || "Login failed");
                } finally {
                  setLoading(false);
                }
              }}
            >
              {loading ? "Signing in…" : "Login"}
            </Button>

            <Button
              className="w-full"
              variant="soft"
              onClick={() => {
                setError("Google sign-in is a UI placeholder (OAuth not wired yet).");
              }}
            >
              <Chrome className="h-4 w-4" /> Continue with Google
            </Button>
          </div>

          <div className="mt-5 text-center text-sm text-slate-600">
            Don’t have an account?{" "}
            <button
              className="font-semibold text-slate-900 hover:underline"
              onClick={() => navigate("/signup")}
            >
              Sign up
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}







