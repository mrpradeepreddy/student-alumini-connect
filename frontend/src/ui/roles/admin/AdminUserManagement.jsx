import React, { useMemo, useState } from "react";
import { Check, Download, Shield, X } from "lucide-react";

import { Badge } from "../../components/Badge.jsx";
import { Button } from "../../components/Button.jsx";
import { Card } from "../../components/Card.jsx";

function UserRow({ user, onApprove, onReject }) {
  return (
    <div className="flex flex-col justify-between gap-3 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:flex-row sm:items-center">
      <div>
        <div className="text-sm font-semibold text-slate-900">{user.email}</div>
        <div className="mt-1 flex items-center gap-2 text-xs text-slate-600">
          <Badge tone={user.role === "admin" ? "red" : user.role === "alumni" ? "green" : user.role === "faculty" ? "orange" : "blue"}>
            {user.role}
          </Badge>
          <span>•</span>
          <span>status: {user.status}</span>
        </div>
      </div>
      <div className="flex items-center gap-2">
        <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 focus:ring-emerald-600" onClick={onApprove}>
          <Check className="h-4 w-4" /> Approve
        </Button>
        <Button size="sm" variant="danger" onClick={onReject}>
          <X className="h-4 w-4" /> Reject
        </Button>
      </div>
    </div>
  );
}

export function AdminUserManagement() {
  const seed = useMemo(
    () => [
      { id: "1", email: "alumni1@example.com", role: "alumni", status: "pending" },
      { id: "2", email: "alumni2@example.com", role: "alumni", status: "pending" },
      { id: "3", email: "student1@example.com", role: "student", status: "active" }
    ],
    []
  );
  const [users, setUsers] = useState(seed);

  return (
    <div className="space-y-4">
      <Card
        title="Approval Queue"
        actions={
          <Button size="sm" variant="soft">
            <Download className="h-4 w-4" /> Export
          </Button>
        }
      >
        <div className="space-y-3">
          {users.filter((u) => u.status === "pending").length === 0 ? (
            <div className="text-sm text-slate-600">No pending users.</div>
          ) : (
            users
              .filter((u) => u.status === "pending")
              .map((u) => (
                <UserRow
                  key={u.id}
                  user={u}
                  onApprove={() => setUsers((xs) => xs.map((x) => (x.id === u.id ? { ...x, status: "active" } : x)))}
                  onReject={() => setUsers((xs) => xs.map((x) => (x.id === u.id ? { ...x, status: "rejected" } : x)))}
                />
              ))
          )}
        </div>
      </Card>

      <Card title="Quick Actions Panel">
        <div className="grid gap-2 sm:grid-cols-2">
          <Button variant="soft">
            <Shield className="h-4 w-4" /> Reset Password
          </Button>
          <Button variant="danger">
            <Shield className="h-4 w-4" /> Ban User
          </Button>
        </div>
        <div className="mt-4 text-xs text-slate-600">Role changes should require admin confirmation (backend TODO).</div>
      </Card>
    </div>
  );
}







