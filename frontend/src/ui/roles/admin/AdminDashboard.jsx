import React from "react";
import { Activity, Download, ShieldAlert } from "lucide-react";

import { Badge } from "../../components/Badge.jsx";
import { Button } from "../../components/Button.jsx";
import { Card } from "../../components/Card.jsx";

function Metric({ label, value, tone }) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <div className="text-xs font-medium text-slate-500">{label}</div>
      <div className="mt-2 flex items-center justify-between">
        <div className="text-2xl font-semibold text-slate-900">{value}</div>
        <Badge tone={tone}>System</Badge>
      </div>
    </div>
  );
}

function LogRow({ log }) {
  return (
    <div className="flex items-start justify-between gap-3 rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200">
      <div>
        <div className="text-sm font-semibold text-slate-900">{log.action}</div>
        <div className="mt-1 text-xs text-slate-600">
          {log.ts} • {log.role}
        </div>
      </div>
      <Badge tone={log.role === "admin" ? "red" : "slate"}>{log.role}</Badge>
    </div>
  );
}

export function AdminDashboard() {
  const logs = [
    { ts: "10:12", role: "admin", action: "user.approve alumni@example.com" },
    { ts: "09:44", role: "student", action: "mentorship.request → alumni_id" },
    { ts: "Yesterday", role: "alumni", action: "job.submit pending_approval" }
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Metric label="Total Users" value="412" tone="blue" />
        <Metric label="Active Mentorships" value="36" tone="purple" />
        <Metric label="Uptime" value="99.9%" tone="green" />
        <Metric label="Pending Approvals" value="7" tone="red" />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card title="System Logs" actions={<Badge tone="slate">Scrollable</Badge>}>
            <div className="max-h-[360px] space-y-2 overflow-auto pr-1">
              {logs.map((l) => (
                <LogRow key={l.ts + l.action} log={l} />
              ))}
            </div>
          </Card>
        </div>

        <Card title="Quick Actions">
          <div className="space-y-2">
            <Button className="w-full" variant="soft">
              <Activity className="h-4 w-4" /> Export User Data
            </Button>
            <Button className="w-full" variant="soft">
              <Download className="h-4 w-4" /> Download Reports
            </Button>
            <Button className="w-full" variant="danger">
              <ShieldAlert className="h-4 w-4" /> Ban User
            </Button>
          </div>
          <div className="mt-4 text-xs text-slate-600">Critical actions are logged (backend supports audit logs).</div>
        </Card>
      </div>
    </div>
  );
}







