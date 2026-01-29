import React from "react";
import { Check, Clock, X } from "lucide-react";

import { Badge } from "../../components/Badge.jsx";
import { Button } from "../../components/Button.jsx";
import { Card } from "../../components/Card.jsx";

function Stat({ label, value, tone }) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <div className="text-xs font-medium text-slate-500">{label}</div>
      <div className="mt-2 flex items-center justify-between">
        <div className="text-2xl font-semibold text-slate-900">{value}</div>
        <Badge tone={tone}>Today</Badge>
      </div>
    </div>
  );
}

function RequestRow({ req }) {
  return (
    <div className="flex flex-col justify-between gap-3 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:flex-row sm:items-center">
      <div>
        <div className="text-sm font-semibold text-slate-900">{req.student}</div>
        <div className="mt-1 text-xs text-slate-600">
          {req.major} • {req.interests}
        </div>
        <div className="mt-2">
          <Badge tone="orange">
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> Pending
            </span>
          </Badge>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-600">
          <Check className="h-4 w-4" /> Accept
        </Button>
        <Button size="sm" variant="danger">
          <X className="h-4 w-4" /> Decline
        </Button>
      </div>
    </div>
  );
}

export function AlumniDashboard() {
  const requests = [
    { student: "Ananya Singh", major: "CSE", interests: "Web Dev, React" },
    { student: "Kunal Mehta", major: "IT", interests: "Product, Startups" }
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Active Mentees" value="3" tone="green" />
        <Stat label="Pending Requests" value="2" tone="orange" />
        <Stat label="Jobs Posted" value="1" tone="blue" />
        <Stat label="Mentoring Hours" value="12" tone="purple" />
      </div>

      <Card title="Pending Mentorship Requests">
        <div className="space-y-3">
          {requests.length === 0 ? (
            <div className="text-sm text-slate-600">No pending requests.</div>
          ) : (
            requests.map((r) => <RequestRow key={r.student} req={r} />)
          )}
        </div>
      </Card>
    </div>
  );
}


