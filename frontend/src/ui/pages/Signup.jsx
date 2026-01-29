import React, { useMemo, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { Chrome } from "lucide-react";

import { Button } from "../components/Button.jsx";
import { useAuth } from "../state/auth.jsx";

function Field({ label, children, hint }) {
  return (
    <label className="block text-sm font-medium text-slate-700">
      {label}
      <div className="mt-1">{children}</div>
      {hint ? <div className="mt-1 text-xs text-slate-500">{hint}</div> : null}
    </label>
  );
}

function TagInput({ value, onChange, placeholder }) {
  const [draft, setDraft] = useState("");
  const tags = value || [];
  return (
    <div className="rounded-xl border border-slate-200 px-2 py-2 focus-within:ring-2 focus-within:ring-slate-900">
      <div className="flex flex-wrap gap-2">
        {tags.map((t) => (
          <button
            key={t}
            type="button"
            className="rounded-full bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-200"
            onClick={() => onChange(tags.filter((x) => x !== t))}
            title="Remove"
          >
            {t} ×
          </button>
        ))}
        <input
          className="min-w-[160px] flex-1 bg-transparent px-1 py-1 text-sm outline-none"
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={placeholder}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === ",") {
              e.preventDefault();
              const next = draft.trim().replace(/,$/, "");
              if (!next) return;
              if (!tags.includes(next)) onChange([...tags, next]);
              setDraft("");
            }
            if (e.key === "Backspace" && !draft && tags.length) {
              onChange(tags.slice(0, -1));
            }
          }}
        />
      </div>
    </div>
  );
}

export function SignupPage() {
  const auth = useAuth();
  const navigate = useNavigate();

  const [role, setRole] = useState("student"); // signup supports Student/Alumni
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [skills, setSkills] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Student fields
  const [college, setCollege] = useState("");
  const [branch, setBranch] = useState("");
  const [gradYear, setGradYear] = useState("");

  // Alumni fields
  const [company, setCompany] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [yearsExp, setYearsExp] = useState("");
  const [linkedin, setLinkedin] = useState("");

  const roleFieldsOk = useMemo(() => {
    if (role === "student") return Boolean(college && branch && gradYear);
    return Boolean(gradYear && company && jobTitle && yearsExp && linkedin);
  }, [role, college, branch, gradYear, company, jobTitle, yearsExp, linkedin]);

  if (auth.isAuthenticated) return <Navigate to="/" replace />;

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto flex min-h-screen max-w-2xl items-center px-4 py-10">
        <div className="w-full rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
          <div className="text-2xl font-semibold text-slate-900">Sign up</div>
          <div className="mt-1 text-sm text-slate-600">Create an account and complete role onboarding.</div>

          {error ? (
            <div className="mt-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">{error}</div>
          ) : null}

          <div className="mt-5 grid gap-4 lg:grid-cols-2">
            <div className="space-y-3">
              <Field label="Role">
                <select
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                >
                  <option value="student">Student</option>
                  <option value="alumni">Alumni</option>
                </select>
              </Field>

              <Field label="Full Name">
                <input
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Your name"
                />
              </Field>

              <Field label="Email">
                <input
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@college.edu"
                  autoComplete="email"
                />
              </Field>

              <Field label="Password" hint="Minimum 8 characters">
                <input
                  type="password"
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="new-password"
                />
              </Field>

              <Field label="Skills (press Enter to add)" hint="Example: React, Python, SQL">
                <TagInput value={skills} onChange={setSkills} placeholder="Type a skill and press Enter" />
              </Field>
            </div>

            <div className="space-y-3">
              {role === "student" ? (
                <>
                  <Field label="College Name">
                    <input
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
                      value={college}
                      onChange={(e) => setCollege(e.target.value)}
                      placeholder="College of Engineering"
                    />
                  </Field>
                  <Field label="Branch / Department">
                    <input
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
                      value={branch}
                      onChange={(e) => setBranch(e.target.value)}
                      placeholder="CSE"
                    />
                  </Field>
                  <Field label="Graduation Year">
                    <input
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
                      value={gradYear}
                      onChange={(e) => setGradYear(e.target.value)}
                      placeholder="2027"
                      inputMode="numeric"
                    />
                  </Field>
                </>
              ) : (
                <>
                  <Field label="Graduation Year">
                    <input
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
                      value={gradYear}
                      onChange={(e) => setGradYear(e.target.value)}
                      placeholder="2022"
                      inputMode="numeric"
                    />
                  </Field>
                  <Field label="Current Company">
                    <input
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Nimbus"
                    />
                  </Field>
                  <Field label="Job Title">
                    <input
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
                      value={jobTitle}
                      onChange={(e) => setJobTitle(e.target.value)}
                      placeholder="Software Engineer"
                    />
                  </Field>
                  <Field label="Years of Experience">
                    <input
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
                      value={yearsExp}
                      onChange={(e) => setYearsExp(e.target.value)}
                      placeholder="2"
                      inputMode="numeric"
                    />
                  </Field>
                  <Field label="LinkedIn Profile URL">
                    <input
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
                      value={linkedin}
                      onChange={(e) => setLinkedin(e.target.value)}
                      placeholder="https://linkedin.com/in/yourhandle"
                    />
                  </Field>
                </>
              )}
            </div>
          </div>

          <div className="mt-6 grid gap-2 sm:grid-cols-2">
            <Button
              variant="soft"
              onClick={() => setError("Google sign-up is a UI placeholder (OAuth not wired yet).")}
            >
              <Chrome className="h-4 w-4" /> Sign up with Google
            </Button>
            <Button
              disabled={loading || !fullName || !email || password.length < 8 || !roleFieldsOk}
              onClick={async () => {
                setError("");
                setLoading(true);
                try {
                  const profile = {
                    full_name: fullName,
                    bio: "",
                    skills_text: skills.join(", "),
                    profile_completed: true,
                    // role-specific extra fields stored server-side (backend will be extended)
                    college_name: role === "student" ? college : null,
                    branch: role === "student" ? branch : null,
                    graduation_year: gradYear ? Number(gradYear) : null,
                    company: role === "alumni" ? company : null,
                    job_title: role === "alumni" ? jobTitle : null,
                    years_experience: role === "alumni" ? Number(yearsExp) : null,
                    linkedin_url: role === "alumni" ? linkedin : null
                  };
                  await auth.signup({ email, password, role, profile });
                  navigate("/", { replace: true });
                } catch (e) {
                  setError(e.message || "Sign up failed");
                } finally {
                  setLoading(false);
                }
              }}
            >
              {loading ? "Creating…" : "Create account"}
            </Button>
          </div>

          <div className="mt-5 text-center text-sm text-slate-600">
            Already have an account?{" "}
            <button className="font-semibold text-slate-900 hover:underline" onClick={() => navigate("/login")}>
              Login
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}







