import React, { useState } from "react";

import { Badge } from "../../components/Badge.jsx";
import { Button } from "../../components/Button.jsx";
import { Card } from "../../components/Card.jsx";

function Slider({ label, value, onChange }) {
  return (
    <div>
      <div className="flex items-center justify-between">
        <div className="text-sm font-medium text-slate-900">{label}</div>
        <Badge tone="slate">{value}</Badge>
      </div>
      <input
        type="range"
        min="0"
        max="100"
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-2 w-full"
      />
    </div>
  );
}

export function AdminAIConfig() {
  const [skills, setSkills] = useState(60);
  const [industry, setIndustry] = useState(25);
  const [goals, setGoals] = useState(15);

  const reset = () => {
    setSkills(60);
    setIndustry(25);
    setGoals(15);
  };

  return (
    <div className="space-y-4">
      <Card title="AI Matching Rules (Weights)">
        <div className="space-y-5">
          <Slider label="Skills Weight" value={skills} onChange={setSkills} />
          <Slider label="Industry Weight" value={industry} onChange={setIndustry} />
          <Slider label="Goals Weight" value={goals} onChange={setGoals} />
        </div>
        <div className="mt-6 flex items-center gap-2">
          <Button variant="soft" onClick={reset}>
            Reset Defaults
          </Button>
          <Button
            onClick={() => {
              alert("Saved (demo). Wire to backend /admin/ai-config later.");
            }}
          >
            Save Configuration
          </Button>
        </div>
        <div className="mt-4 text-xs text-slate-600">
          Admin can override AI logic. (Backend implementation is a follow-up.)
        </div>
      </Card>
    </div>
  );
}







