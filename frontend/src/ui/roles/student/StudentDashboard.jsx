import React from "react";
import { CalendarDays, Sparkles, Target } from "lucide-react";

import { Card } from "../../components/Card.jsx";
import { Badge } from "../../components/Badge.jsx";
import { Button } from "../../components/Button.jsx";
import { useAuth } from "../../state/auth.jsx";

function StatCard({ label, value, tone, icon: Icon }) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-xs font-medium text-slate-500">{label}</div>
          <div className="mt-2 text-2xl font-semibold text-slate-900">{value}</div>
        </div>
        <div className="rounded-xl bg-slate-50 p-2 ring-1 ring-slate-200">
          <Icon className="h-5 w-5 text-slate-700" />
        </div>
      </div>
      <div className="mt-3">
        <Badge tone={tone}>This month</Badge>
      </div>
    </div>
  );
}

function UpcomingEvents() {
  const events = [
    { date: "Feb 02", title: "Alumni AMA: Career Switch to AI", tone: "purple" },
    { date: "Feb 09", title: "Resume Review Workshop", tone: "blue" },
    { date: "Feb 15", title: "Internship Fair", tone: "green" }
  ];
  return (
    <Card title="Upcoming Events">
      <div className="space-y-3">
        {events.map((e) => (
          <div key={e.title} className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200">
            <div className="flex items-center gap-3">
              <div className="rounded-lg bg-white px-2 py-1 text-xs font-semibold text-slate-800 ring-1 ring-slate-200">
                {e.date}
              </div>
              <div className="text-sm font-medium text-slate-900">{e.title}</div>
            </div>
            <Badge tone={e.tone}>Campus</Badge>
          </div>
        ))}
      </div>
    </Card>
  );
}

function RecommendationCard() {
  return (
    <div className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 p-5 text-white shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm font-semibold">Complete your profile</div>
          <div className="mt-1 text-sm text-white/85">
            Profile completion unlocks mentorship requests and improves AI mentor ranking.
          </div>
        </div>
        <Sparkles className="h-6 w-6 text-white/90" />
      </div>
      <div className="mt-4">
        <Button variant="soft" className="bg-white/15 text-white hover:bg-white/20 focus:ring-white">
          Finish Profile
        </Button>
      </div>
    </div>
  );
}

export function StudentDashboard() {
  const { theme } = useAuth();

  return (
    <div className="space-y-6">
      <div className={"rounded-2xl bg-gradient-to-r p-6 text-white shadow-sm " + theme.accent}>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="text-xs font-medium text-white/80">Student Portal</div>
            <div className="mt-1 text-2xl font-semibold">Welcome back</div>
            <div className="mt-1 text-sm text-white/85">Track mentorship, jobs, and AI recommendations.</div>
          </div>
          <div className="mt-3 sm:mt-0">
            <Button variant="soft" className="bg-white/15 text-white hover:bg-white/20 focus:ring-white">
              Find My Mentor
            </Button>
          </div>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard label="Mentorship Sessions" value="2" tone="blue" icon={Target} />
        <StatCard label="Jobs Applied" value="5" tone="purple" icon={Sparkles} />
        <StatCard label="Skills Verified" value="3" tone="green" icon={CalendarDays} />
      </div>

      <RecommendationCard />

      <div className="grid gap-4 lg:grid-cols-2">
        <UpcomingEvents />
        <Card title="Notifications">
          <div className="space-y-3">
            <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200">
              <div className="text-sm font-medium text-slate-900">Profile completion reminder</div>
              <div className="mt-1 text-xs text-slate-600">Complete your profile to unlock mentorship requests.</div>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200">
              <div className="text-sm font-medium text-slate-900">Mentor suggestion updated</div>
              <div className="mt-1 text-xs text-slate-600">AI refreshed your top matches based on your goals.</div>
            </div>
            <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200">
              <div className="text-sm font-medium text-slate-900">New job posted</div>
              <div className="mt-1 text-xs text-slate-600">2 alumni posted internships in your interests.</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}


