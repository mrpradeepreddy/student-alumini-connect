import React, { useMemo, useState } from "react";
import { Send } from "lucide-react";

import { Badge } from "../../components/Badge.jsx";
import { Button } from "../../components/Button.jsx";
import { Card } from "../../components/Card.jsx";

function StatusBadge({ status }) {
  return <Badge tone={status === "Active" ? "green" : "orange"}>{status}</Badge>;
}

export function FacultyStudentTracking() {
  const students = useMemo(
    () => [
      { name: "Aarav Patel", major: "CSE", status: "Active", mentor: "Aditi Sharma", last: "2d ago" },
      { name: "Ananya Singh", major: "IT", status: "Pending", mentor: "—", last: "5d ago" },
      { name: "Kunal Mehta", major: "CSE", status: "Active", mentor: "Rahul Verma", last: "1w ago" }
    ],
    []
  );

  const [selected, setSelected] = useState(students[0]?.name ?? "");

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Card title="Student Tracking">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="text-xs font-semibold text-slate-500">
                <tr>
                  <th className="py-2 pr-4">Student</th>
                  <th className="py-2 pr-4">Major</th>
                  <th className="py-2 pr-4">Status</th>
                  <th className="py-2 pr-4">Assigned Mentor</th>
                  <th className="py-2 pr-4">Last Interaction</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {students.map((s) => (
                  <tr key={s.name} className="text-slate-800">
                    <td className="py-3 pr-4 font-medium">{s.name}</td>
                    <td className="py-3 pr-4">{s.major}</td>
                    <td className="py-3 pr-4">
                      <StatusBadge status={s.status} />
                    </td>
                    <td className="py-3 pr-4">{s.mentor}</td>
                    <td className="py-3 pr-4 text-slate-600">{s.last}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      <div>
        <Card title="Recommendation Panel">
          <label className="text-sm font-medium text-slate-700">
            Select student
            <select
              className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-slate-900"
              value={selected}
              onChange={(e) => setSelected(e.target.value)}
            >
              {students.map((s) => (
                <option key={s.name} value={s.name}>
                  {s.name}
                </option>
              ))}
            </select>
          </label>
          <div className="mt-4 text-xs text-slate-600">
            Faculty recommendations influence AI ranking (weight boost). This is a UI placeholder—wire to backend later.
          </div>
          <div className="mt-5">
            <Button className="w-full">
              <Send className="h-4 w-4" /> Send Recommendation
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}







