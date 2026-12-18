import { useId } from "react";
import { Icon, type IconName } from "./icons";
import "./hrms-motion.css";

/** Attendance + Leave → Payroll engine → PF / ESI / PT / TDS. viewBox 760×340. */
const W = 132, H = 56;
const ENGINE = { x: 302, y: 128, w: 156, h: 84 };
const MID_Y = ENGINE.y + ENGINE.h / 2; // 170

const SOURCES: { y: number; icon: IconName; label: string; sub: string; tint: string; color: string }[] = [
  { y: 72, icon: "clock", label: "Attendance", sub: "Daily punches", tint: "#e0f2fe", color: "#0284c7" },
  { y: 212, icon: "calendar", label: "Leave", sub: "Approved days", tint: "#d1fae5", color: "#059669" },
];
const STATUTORY: { icon: IconName; label: string; sub: string; tint: string; color: string }[] = [
  { icon: "shield", label: "PF", sub: "Provident Fund", tint: "#e0e7ff", color: "#4f46e5" },
  { icon: "heart", label: "ESI", sub: "State Insurance", tint: "#ffe4e6", color: "#e11d48" },
  { icon: "receipt", label: "PT", sub: "Professional Tax", tint: "#fef3c7", color: "#d97706" },
  { icon: "percent", label: "TDS", sub: "Income Tax", tint: "#d1fae5", color: "#059669" },
];
const OUT_X = 608;
const outCy = (i: number) => 56 + i * 76;

function Node({ x, y, icon, label, sub, tint, color }: { x: number; y: number; icon: IconName; label: string; sub: string; tint: string; color: string }) {
  return (
    <g className="hx-node" transform={`translate(${x} ${y})`}>
      <rect className="hx-card" width={W} height={H} rx={12} />
      <rect x={10} y={12} width={32} height={32} rx={8} fill={tint} />
      <g style={{ color }}><Icon name={icon} x={14} y={16} size={24} /></g>
      <text className="hx-title" x={52} y={27}>{label}</text>
      <text className="hx-sub" x={52} y={42}>{sub}</text>
    </g>
  );
}

function Pulse({ x, y, d = 0 }: { x: number; y: number; d?: number }) {
  return (
    <g transform={`translate(${x} ${y})`} style={{ ["--d" as string]: `${d}s` }}>
      <circle className="hx-pulse-ring" r={5} />
      <circle r={5} fill="#4f46e5" stroke="#fff" strokeWidth={2} />
    </g>
  );
}

export function PayrollFlow({ className }: { className?: string }) {
  const uid = useId();
  const inPaths = SOURCES.map((s) => `M${20 + W},${s.y + H / 2} C227,${s.y + H / 2} 227,${MID_Y} ${ENGINE.x},${MID_Y}`);
  const outPaths = STATUTORY.map((_, i) => `M${ENGINE.x + ENGINE.w},${MID_Y} C533,${MID_Y} 533,${outCy(i)} ${OUT_X},${outCy(i)}`);

  return (
    <svg className={`hx-svg ${className ?? ""}`} viewBox="0 0 760 340" role="img" aria-labelledby={`${uid}t ${uid}d`}>
      <title id={`${uid}t`}>Attendance and leave flowing into statutory payroll</title>
      <desc id={`${uid}d`}>Attendance punches and approved leave feed the payroll engine, which computes PF, ESI, Professional Tax and TDS.</desc>

      <g aria-hidden="true">
        {[...inPaths, ...outPaths].map((d, i) => <path key={`t${i}`} className="hx-track" d={d} />)}
        {inPaths.map((d, i) => <path key={`i${i}`} className="hx-flow" d={d} style={{ ["--d" as string]: `${i * -0.3}s` }} />)}
        {outPaths.map((d, i) => <path key={`o${i}`} className="hx-flow" d={d} style={{ ["--d" as string]: `${i * -0.2}s` }} />)}
      </g>

      <g>{SOURCES.map((s) => <Node key={s.label} {...s} x={20} />)}</g>

      <g className="hx-node hx-node-engine" transform={`translate(${ENGINE.x} ${ENGINE.y})`}>
        <rect className="hx-card" width={ENGINE.w} height={ENGINE.h} rx={16} />
        <Icon name="payroll" x={ENGINE.w / 2 - 14} y={12} size={28} />
        <text className="hx-title" x={ENGINE.w / 2} y={58} textAnchor="middle">Payroll Engine</text>
        <text className="hx-sub" x={ENGINE.w / 2} y={73} textAnchor="middle">Auto-computed</text>
      </g>

      <g>{STATUTORY.map((s, i) => <Node key={s.label} {...s} x={OUT_X} y={outCy(i) - H / 2} />)}</g>

      <g aria-hidden="true">
        <Pulse x={ENGINE.x} y={MID_Y} />
        <Pulse x={ENGINE.x + ENGINE.w} y={MID_Y} d={1.2} />
      </g>

      <g aria-hidden="true">
        <text className="hx-eyebrow" x={86} y={328}>INPUTS</text>
        <text className="hx-eyebrow" x={380} y={328}>PROCESS</text>
        <text className="hx-eyebrow" x={674} y={328}>STATUTORY</text>
      </g>
    </svg>
  );
}
