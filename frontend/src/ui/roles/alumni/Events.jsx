import React from "react";

import { Badge } from "../../components/Badge.jsx";
import { Card } from "../../components/Card.jsx";

export function AlumniEvents() {
  const events = [
    { id: "e1", date: "Feb 03", title: "Alumni Networking Night", type: "Event" },
    { id: "e2", date: "Feb 11", title: "Mentorship Orientation", type: "Session" },
    { id: "e3", date: "Feb 19", title: "Career Guidance Webinar", type: "Webinar" }
  ];

  return (
    <div className="space-y-4">
      <Card title="Events">
        <div className="space-y-3">
          {events.map((e) => (
            <div key={e.id} className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200">
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-white px-2 py-1 text-xs font-semibold text-slate-800 ring-1 ring-slate-200">
                  {e.date}
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-900">{e.title}</div>
                  <div className="mt-1 text-xs text-slate-600">Hosted by Alumni Office</div>
                </div>
              </div>
              <Badge tone="blue">{e.type}</Badge>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}







