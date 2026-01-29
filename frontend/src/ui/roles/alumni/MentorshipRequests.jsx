import React from "react";
import { Check, X } from "lucide-react";

import { Badge } from "../../components/Badge.jsx";
import { Button } from "../../components/Button.jsx";
import { Card } from "../../components/Card.jsx";

export function AlumniMentorshipRequests() {
  const requests = [
    { id: "1", student: "Ananya Singh", major: "CSE", interests: "React, Web Dev", status: "pending" },
    { id: "2", student: "Kunal Mehta", major: "IT", interests: "Product, Startups", status: "pending" }
  ];

  return (
    <div className="space-y-4">
      <Card title="Mentorship Requests">
        <div className="space-y-3">
          {requests.map((r) => (
            <div key={r.id} className="flex flex-col justify-between gap-3 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:flex-row sm:items-center">
              <div>
                <div className="text-sm font-semibold text-slate-900">{r.student}</div>
                <div className="mt-1 text-xs text-slate-600">
                  {r.major} • {r.interests}
                </div>
                <div className="mt-2">
                  <Badge tone="orange">Pending</Badge>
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
          ))}
        </div>
      </Card>
    </div>
  );
}







