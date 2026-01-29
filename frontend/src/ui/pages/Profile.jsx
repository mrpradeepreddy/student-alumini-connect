import React, { useEffect, useMemo, useState } from "react";

import { Badge } from "../components/Badge.jsx";
import { Button } from "../components/Button.jsx";
import { Card } from "../components/Card.jsx";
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

function toTags(text) {
  return (text || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function fromTags(tags) {
  return (tags || []).join(", ");
}

export function ProfilePage() {
  const auth = useAuth();
  const [profile, setProfile] = useState(null);
  const [draft, setDraft] = useState(null);
  const [status, setStatus] = useState({ type: "idle", message: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    async function load() {
      setLoading(true);
      try {
        const p = await auth.getProfile();
        if (!cancelled) {
          setProfile(p);
          setDraft({
            ...p,
            skills: toTags(p.skills_text)
          });
        }
      } catch (e) {
        if (!cancelled) setStatus({ type: "error", message: e.message || "Failed to load profile" });
      } finally {
        if (!cancelled) setLoading(false);
      }
    }
    load();
    return () => {
      cancelled = true;
    };
  }, [auth]);

  const canSave = useMemo(() => {
    if (!draft) return false;
    if (!draft.full_name) return false;
    return true;
  }, [draft]);

  if (loading) {
    return <div className="text-sm text-slate-600">Loading profile…</div>;
  }

  return (
    <div className="space-y-4">
      <Card
        title="Profile"
        actions={
          <div className="flex items-center gap-2">
            <Badge tone="slate">{auth.user?.role}</Badge>
            <Badge tone="slate">{auth.user?.email}</Badge>
          </div>
        }
      >
        {status.type === "error" ? (
          <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">{status.message}</div>
        ) : status.type === "success" ? (
          <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-800">{status.message}</div>
        ) : null}

        <div className="grid gap-4 lg:grid-cols-2">
          <div className="space-y-3">
            <Field label="Profile Photo" hint="Upload will be wired when backend upload endpoint is added.">
              <input
                type="file"
                accept="image/*"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm"
                onChange={() => setStatus({ type: "error", message: "Photo upload not wired yet (backend step next)." })}
              />
            </Field>

            <Field label="Full name">
              <input
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
                value={draft?.full_name || ""}
                onChange={(e) => setDraft((d) => ({ ...d, full_name: e.target.value }))}
              />
            </Field>

            <Field label="Email (read-only)">
              <input
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600"
                value={auth.user?.email || ""}
                readOnly
              />
            </Field>

            <Field label="Role (read-only)">
              <input
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600"
                value={auth.user?.role || ""}
                readOnly
              />
            </Field>

            <Field label="Bio / About Me">
              <textarea
                className="min-h-[120px] w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
                value={draft?.bio || ""}
                onChange={(e) => setDraft((d) => ({ ...d, bio: e.target.value }))}
              />
            </Field>
          </div>

          <div className="space-y-3">
            {auth.role === "student" ? (
              <>
                <Field label="College">
                  <input
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
                    value={draft?.college_name || ""}
                    onChange={(e) => setDraft((d) => ({ ...d, college_name: e.target.value }))}
                  />
                </Field>
                <Field label="Branch">
                  <input
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
                    value={draft?.branch || ""}
                    onChange={(e) => setDraft((d) => ({ ...d, branch: e.target.value }))}
                  />
                </Field>
                <Field label="Graduation Year">
                  <input
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
                    value={draft?.graduation_year ?? ""}
                    onChange={(e) => setDraft((d) => ({ ...d, graduation_year: e.target.value ? Number(e.target.value) : null }))}
                    inputMode="numeric"
                  />
                </Field>
              </>
            ) : auth.role === "alumni" ? (
              <>
                <Field label="Company">
                  <input
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
                    value={draft?.company || ""}
                    onChange={(e) => setDraft((d) => ({ ...d, company: e.target.value }))}
                  />
                </Field>
                <Field label="Job Title">
                  <input
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
                    value={draft?.job_title || ""}
                    onChange={(e) => setDraft((d) => ({ ...d, job_title: e.target.value }))}
                  />
                </Field>
                <Field label="Experience (years)">
                  <input
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
                    value={draft?.years_experience ?? ""}
                    onChange={(e) => setDraft((d) => ({ ...d, years_experience: e.target.value ? Number(e.target.value) : null }))}
                    inputMode="numeric"
                  />
                </Field>
                <Field label="LinkedIn URL">
                  <input
                    className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
                    value={draft?.linkedin_url || ""}
                    onChange={(e) => setDraft((d) => ({ ...d, linkedin_url: e.target.value }))}
                  />
                </Field>
              </>
            ) : null}

            <Field label="Skills" hint="Comma-separated (UI tags will be improved next).">
              <input
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
                value={fromTags(draft?.skills || [])}
                onChange={(e) => setDraft((d) => ({ ...d, skills: toTags(e.target.value) }))}
                placeholder="React, Python, SQL"
              />
            </Field>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2">
          <Button
            variant="soft"
            onClick={() => {
              setDraft({ ...profile, skills: toTags(profile?.skills_text) });
              setStatus({ type: "idle", message: "" });
            }}
          >
            Reset
          </Button>
          <Button
            disabled={!canSave}
            onClick={async () => {
              setStatus({ type: "idle", message: "" });
              try {
                const payload = { ...draft, skills_text: fromTags(draft.skills), skills: undefined };
                const updated = await auth.updateProfile(payload);
                setProfile(updated);
                setDraft({ ...updated, skills: toTags(updated.skills_text) });
                setStatus({ type: "success", message: "Saved changes." });
              } catch (e) {
                setStatus({ type: "error", message: e.message || "Save failed" });
              }
            }}
          >
            Save Changes
          </Button>
        </div>
      </Card>
    </div>
  );
}







