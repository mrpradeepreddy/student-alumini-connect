import React from "react";
import { Briefcase, ExternalLink } from "lucide-react";

import { Badge } from "../../components/Badge.jsx";
import { Button } from "../../components/Button.jsx";
import { Card } from "../../components/Card.jsx";

function JobCard({ job }) {
  return (
    <div className="flex items-start justify-between gap-4 rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <div className="flex items-start gap-3">
        <div className="mt-1 flex h-9 w-9 items-center justify-center rounded-lg bg-slate-50 ring-1 ring-slate-200">
          <Briefcase className="h-4 w-4 text-slate-700" />
        </div>
        <div>
          <div className="text-sm font-semibold text-slate-900">{job.title}</div>
          <div className="mt-1 text-xs text-slate-600">{job.company}</div>
          <div className="mt-2 flex items-center gap-2">
            <Badge tone={job.tone}>{job.type}</Badge>
            <span className="text-xs text-slate-500">Posted {job.posted}</span>
          </div>
        </div>
      </div>
      <Button variant="soft" size="sm">
        View Details <ExternalLink className="h-4 w-4" />
      </Button>
    </div>
  );
}

export function StudentJobBoard() {
  const jobs = [
    { title: "Frontend Intern", company: "Orbit Labs", type: "Internship", posted: "2 days ago", tone: "purple" },
    { title: "Junior Backend Engineer", company: "Nimbus", type: "Full-time", posted: "1 week ago", tone: "blue" },
    { title: "Data Analyst", company: "AstraAI", type: "Part-time", posted: "3 weeks ago", tone: "green" }
  ];

  return (
    <div className="space-y-4">
      <Card title="Job Board (Student)">
        <div className="space-y-3">
          {jobs.map((j) => (
            <JobCard key={j.title} job={j} />
          ))}
        </div>
      </Card>
    </div>
  );
}







