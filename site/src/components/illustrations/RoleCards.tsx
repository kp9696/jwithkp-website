import { useId } from "react";
import { Icon, type IconName } from "./icons";
import "./hrms-motion.css";

export type Role = "admin" | "manager" | "employee";

const ROLES: Record<Role, { title: string; blurb: string; icon: IconName; rows: string[] }> = {
  admin: { title: "HR Admin", blurb: "Configure, run and audit", icon: "admin", rows: ["Run payroll", "Statutory filings", "Policies & audit"] },
  manager: { title: "Manager", blurb: "Lead and approve", icon: "team", rows: ["Approve leave", "Team attendance", "Reviews & goals"] },
  employee: { title: "Employee", blurb: "Self-service", icon: "user", rows: ["Punch in / out", "Payslips & tax", "Apply for leave"] },
};

/** One self-service view card. viewBox 240×280, hover/focus lifts the card and redraws the ticks. */
export function RoleCard({ role }: { role: Role }) {
  const uid = useId();
  const r = ROLES[role];
  return (
    <article className="hx-role" data-role={role} tabIndex={0}>
      <svg className="hx-svg" viewBox="0 0 240 280" role="img" aria-labelledby={`${uid}t`}>
        <title id={`${uid}t`}>{`${r.title}: ${r.rows.join(", ")}`}</title>
        <rect className="hx-bg" x={1} y={1} width={238} height={278} rx={16} />
        <path className="hx-band" d="M1 104V17A16 16 0 0117 1h206a16 16 0 0116 16v87z" />
        <g aria-hidden="true">
          <circle className="hx-deco" cx={36} cy={28} r={22} />
          <circle className="hx-deco" cx={214} cy={84} r={30} />
          <circle className="hx-deco" cx={190} cy={22} r={8} />
        </g>
        <circle className="hx-badge" cx={120} cy={62} r={32} />
        <g className="hx-hero"><Icon name={r.icon} x={102} y={44} size={36} /></g>

        <text className="hx-title" x={120} y={142} textAnchor="middle" style={{ fontSize: 15 }}>{r.title}</text>
        <text className="hx-sub" x={120} y={158} textAnchor="middle">{r.blurb}</text>

        {r.rows.map((label, i) => (
          <g key={label} transform={`translate(24 ${184 + i * 28})`}>
            <circle className="hx-dot" cx={10} cy={0} r={10} />
            <g className="hx-tick hx-ic" style={{ ["--d" as string]: `${i * 0.12}s` }} transform="translate(4 -6) scale(.5)" aria-hidden="true">
              <path d="M4 12l5 5L20 6" pathLength={1} strokeDasharray={1} vectorEffect="non-scaling-stroke" />
            </g>
            <text className="hx-sub" x={30} y={4} style={{ fontSize: 12, fill: "var(--hx-ink)" }}>{label}</text>
          </g>
        ))}
        <rect className="hx-bar" x={24} y={266} width={192} height={4} rx={2} />
      </svg>
    </article>
  );
}

export function RoleCards({ className }: { className?: string }) {
  return (
    <div className={`hx-roles ${className ?? ""}`}>
      {(Object.keys(ROLES) as Role[]).map((r) => <RoleCard key={r} role={r} />)}
    </div>
  );
}
