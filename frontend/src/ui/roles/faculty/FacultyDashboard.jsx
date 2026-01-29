import React from "react";
import { BadgeCheck, TrendingUp } from "lucide-react";

import { Badge } from "../../components/Badge.jsx";
import { Card } from "../../components/Card.jsx";

function Metric({ label, value, tone }) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <div className="text-xs font-medium text-slate-500">{label}</div>
      <div className="mt-2 flex items-center justify-between">
        <div className="text-2xl font-semibold text-slate-900">{value}</div>
        <Badge tone={tone}>Live</Badge>
      </div>
    </div>
  );
}

function TimelineItem({ item }) {
  return (
    <div className="relative pl-6">
      <span className="absolute left-1 top-1.5 h-2 w-2 rounded-full bg-slate-900" />
      <div className="text-sm font-medium text-slate-900">{item.title}</div>
      <div className="mt-1 text-xs text-slate-600">{item.meta}</div>
    </div>
  );
}

export function FacultyDashboard() {
  const feed = [
    { title: "Student updated profile skills", meta: "Aarav • 2h ago" },
    { title: "New mentorship request sent", meta: "Ananya → Rahul • 1d ago" },
    { title: "Alumni achievement recorded", meta: "Sneha promoted • 3d ago" }
  ];
  const topMentors = [
    { name: "Aditi Sharma", badge: "Top Rated" },
    { name: "Rahul Verma", badge: "Top Rated" },
    { name: "Sneha Iyer", badge: "Rising" }
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Metric label="Students Monitored" value="48" tone="blue" />
        <Metric label="Placement Rate" value="72%" tone="green" />
        <Metric label="Alumni Interactions" value="19" tone="purple" />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Activity Feed">
          <div className="space-y-4">
            {feed.map((i) => (
              <TimelineItem key={i.title} item={i} />
            ))}
          </div>
        </Card>

        <Card title="Top Mentors">
          <div className="space-y-3">
            {topMentors.map((m) => (
              <div key={m.name} className="flex items-center justify-between rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200">
                <div className="flex items-center gap-2">
                  <BadgeCheck className="h-4 w-4 text-slate-900" />
                  <div className="text-sm font-semibold text-slate-900">{m.name}</div>
                </div>
                <Badge tone="green">
                  <span className="inline-flex items-center gap-1">
                    <TrendingUp className="h-3.5 w-3.5" /> {m.badge}
                  </span>
                </Badge>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}







