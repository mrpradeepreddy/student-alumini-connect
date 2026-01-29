import React from "react";

export function Card({ title, actions, children, className = "" }) {
  return (
    <section className={"rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200 " + className}>
      {(title || actions) && (
        <div className="mb-4 flex items-start justify-between gap-3">
          {title ? <h3 className="text-sm font-semibold text-slate-900">{title}</h3> : <span />}
          {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
        </div>
      )}
      {children}
    </section>
  );
}







