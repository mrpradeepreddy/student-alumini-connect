import React, { useMemo, useState } from "react";
import { Loader2, Sparkles, Wand2 } from "lucide-react";

import { Badge } from "../../components/Badge.jsx";
import { Button } from "../../components/Button.jsx";
import { Card } from "../../components/Card.jsx";
import { useAuth } from "../../state/auth.jsx";

function ScorePill({ score }) {
  const pct = Math.round(score * 100);
  const tone = pct >= 80 ? "green" : pct >= 60 ? "blue" : "purple";
  return (
    <div className="flex items-center gap-2">
      <div className="text-2xl font-semibold text-slate-900">{pct}%</div>
      <Badge tone={tone}>Match</Badge>
    </div>
  );
}

function MentorCard({ mentor, onRequest }) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm font-semibold text-slate-900">{mentor.name}</div>
          <div className="mt-1 text-xs text-slate-600">
            {mentor.role} • {mentor.company}
          </div>
        </div>
        <ScorePill score={mentor.score} />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2">
        <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200">
          <div className="text-xs font-medium text-slate-500">Skills</div>
          <div className="mt-1 text-sm font-semibold text-slate-900">{mentor.breakdown.skills}%</div>
        </div>
        <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200">
          <div className="text-xs font-medium text-slate-500">Industry</div>
          <div className="mt-1 text-sm font-semibold text-slate-900">{mentor.breakdown.industry}%</div>
        </div>
        <div className="rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200">
          <div className="text-xs font-medium text-slate-500">Goals</div>
          <div className="mt-1 text-sm font-semibold text-slate-900">{mentor.breakdown.goals}%</div>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="text-xs text-slate-600">Confidence: {Math.round(mentor.confidence * 100)}%</div>
        <Button size="sm" onClick={() => onRequest(mentor)}>
          Request Mentorship
        </Button>
      </div>
    </div>
  );
}

export function AIMatchingView() {
  const { theme } = useAuth();
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState([]);

  const demoResults = useMemo(
    () => [
      {
        id: "1",
        name: "Aditi Sharma",
        role: "Senior Engineer",
        company: "Nimbus",
        score: 0.86,
        confidence: 0.82,
        breakdown: { skills: 88, industry: 84, goals: 75 }
      },
      {
        id: "2",
        name: "Rahul Verma",
        role: "Product Manager",
        company: "Orbit Labs",
        score: 0.74,
        confidence: 0.7,
        breakdown: { skills: 72, industry: 70, goals: 80 }
      },
      {
        id: "3",
        name: "Sneha Iyer",
        role: "Data Scientist",
        company: "AstraAI",
        score: 0.66,
        confidence: 0.62,
        breakdown: { skills: 68, industry: 60, goals: 70 }
      }
    ],
    []
  );

  return (
    <div className="space-y-6">
      <div className={"rounded-2xl bg-gradient-to-r p-6 text-white shadow-sm " + theme.accent}>
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-medium text-white/80">
              <Wand2 className="h-4 w-4" /> AI-based Skill Matching
            </div>
            <div className="mt-1 text-2xl font-semibold">Find mentors aligned to your skills & goals</div>
            <div className="mt-1 text-sm text-white/85">
              Recommendations are suggestions (not auto-assignments). You control requests.
            </div>
          </div>
          <div className="mt-3 sm:mt-0">
            <Button
              variant="soft"
              className="bg-white/15 text-white hover:bg-white/20 focus:ring-white"
              disabled={loading}
              onClick={async () => {
                setLoading(true);
                setResults([]);
                await new Promise((r) => setTimeout(r, 900));
                setResults(demoResults);
                setLoading(false);
              }}
            >
              {loading ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Matching…
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" /> Find My Mentor
                </>
              )}
            </Button>
          </div>
        </div>
      </div>

      <Card title="Top Matches">
        {loading ? (
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Loader2 className="h-4 w-4 animate-spin" />
            Generating ranked mentors…
          </div>
        ) : results.length === 0 ? (
          <div className="text-sm text-slate-600">No results yet. Click “Find My Mentor”.</div>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {results.map((m) => (
              <MentorCard
                key={m.id}
                mentor={m}
                onRequest={() => {
                  // Placeholder: wire to POST /mentorship/request when auth is hooked up
                  alert("Mentorship request sent (demo).");
                }}
              />
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}


