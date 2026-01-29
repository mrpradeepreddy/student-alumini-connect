import React from "react";

function classNames(...xs) {
  return xs.filter(Boolean).join(" ");
}

export function Button({ children, variant = "primary", size = "md", className = "", ...props }) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-60 disabled:cursor-not-allowed";
  const sizes = size === "sm" ? "px-3 py-2 text-sm" : "px-4 py-2.5 text-sm";
  const variants =
    variant === "primary"
      ? "bg-slate-900 text-white hover:bg-slate-800 focus:ring-slate-900"
      : variant === "soft"
        ? "bg-slate-100 text-slate-900 hover:bg-slate-200 focus:ring-slate-400"
        : variant === "danger"
          ? "bg-rose-600 text-white hover:bg-rose-700 focus:ring-rose-600"
          : "bg-white text-slate-900 ring-1 ring-slate-200 hover:bg-slate-50 focus:ring-slate-400";

  return (
    <button className={classNames(base, sizes, variants, className)} {...props}>
      {children}
    </button>
  );
}







