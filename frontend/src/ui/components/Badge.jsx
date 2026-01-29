import React from "react";

function classNames(...xs) {
  return xs.filter(Boolean).join(" ");
}

export function Badge({ children, tone = "slate" }) {
  const styles =
    tone === "blue"
      ? "bg-blue-50 text-blue-700 ring-blue-200"
      : tone === "purple"
        ? "bg-purple-50 text-purple-700 ring-purple-200"
        : tone === "green"
          ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
          : tone === "orange"
            ? "bg-orange-50 text-orange-700 ring-orange-200"
            : tone === "red"
              ? "bg-rose-50 text-rose-700 ring-rose-200"
              : "bg-slate-50 text-slate-700 ring-slate-200";

  return (
    <span className={classNames("inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ring-1", styles)}>
      {children}
    </span>
  );
}







