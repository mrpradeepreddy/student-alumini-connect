import React, { useState } from "react";
import { Briefcase, Plus } from "lucide-react";

import { Badge } from "../../components/Badge.jsx";
import { Button } from "../../components/Button.jsx";
import { Card } from "../../components/Card.jsx";

function JobPostingModal({ open, onClose, onSubmit }) {
  const [title, setTitle] = useState("");
  const [company, setCompany] = useState("");
  const [type, setType] = useState("Internship");

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
        <div className="text-lg font-semibold text-slate-900">Post a Job</div>
        <div className="mt-4 grid gap-3">
          <label className="text-sm font-medium text-slate-700">
            Job Title
            <input
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Backend Intern"
            />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Company
            <input
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g., Nimbus"
            />
          </label>
          <label className="text-sm font-medium text-slate-700">
            Job Type
            <select
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
              value={type}
              onChange={(e) => setType(e.target.value)}
            >
              <option>Internship</option>
              <option>Full-time</option>
              <option>Part-time</option>
              <option>Contract</option>
            </select>
          </label>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2">
          <Button variant="soft" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              onSubmit({ title, company, type });
              setTitle("");
              setCompany("");
              setType("Internship");
              onClose();
            }}
            disabled={!title || !company}
          >
            Submit
          </Button>
        </div>
      </div>
    </div>
  );
}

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
            <Badge tone="blue">{job.type}</Badge>
            <span className="text-xs text-slate-500">{job.status}</span>
          </div>
        </div>
      </div>
      <Badge tone="orange">Admin approval</Badge>
    </div>
  );
}

export function AlumniJobBoard() {
  const [open, setOpen] = useState(false);
  const [jobs, setJobs] = useState([{ title: "DevOps Intern", company: "Orbit Labs", type: "Internship", status: "Pending" }]);

  return (
    <div className="space-y-4">
      <Card
        title="Job Board (Alumni)"
        actions={
          <Button size="sm" onClick={() => setOpen(true)}>
            <Plus className="h-4 w-4" />
            Post a Job
          </Button>
        }
      >
        <div className="space-y-3">
          {jobs.map((j) => (
            <JobCard key={j.title + j.company} job={j} />
          ))}
        </div>
      </Card>

      <JobPostingModal
        open={open}
        onClose={() => setOpen(false)}
        onSubmit={(job) => setJobs((xs) => [{ ...job, status: "Pending" }, ...xs])}
      />
    </div>
  );
}







