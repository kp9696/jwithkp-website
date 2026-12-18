import type { ComponentType } from "react";
import { D, dl, Sparks, Spot } from "./Spots";
import { Soft, L } from "./SpotLibrary";
import "./hrms-motion.css";

type P = { className?: string };
const star = (cx: number, cy: number, r: number) => {
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5, rr = i % 2 ? r * 0.45 : r;
    return `${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`;
  });
  return `M${pts.join("L")}z`;
};
const Person = ({ x, y, fill, n = 0 }: { x: number; y: number; fill: string; n?: number }) => (
  <g><circle className={`hx-fill-${fill}`} cx={x} cy={y} r={9} /><circle {...D} cx={x} cy={y} r={9} style={dl(n)} /><L d={`M${x - 15} ${y + 24}c0-12 30-12 30 0`} n={n + 1} /></g>
);

export const Offboarding = ({ className }: P) => (
  <Spot title="Offboarding" className={className}>
    <rect className="hx-fill-blue-soft" x={55} y={31} width={50} height={96} rx={3} />
    <rect {...D} x={50} y={26} width={50} height={96} rx={3} />
    <path className="hx-fill-coral" d="M50 26L84 36V114L50 122z" /><L d="M50 26L84 36V114L50 122zM78 76h.01" n={1} />
    <rect className="hx-fill-amber" x={104} y={92} width={34} height={30} rx={3} /><rect {...D} x={104} y={92} width={34} height={30} rx={3} style={dl(3)} /><path className="hx-o" d="M104 102h34M121 92v10" />
    <g className="hx-arrow"><L d="M108 60h22M123 52l8 8-8 8" n={4} /></g>
    <Sparks x={30} y={50} />
  </Spot>
);

const HEART = "M80 126S32 98 32 66a24 24 0 0148-10 24 24 0 0148 10c0 32-48 60-48 60z";
export const Benefits = ({ className }: P) => (
  <Spot title="Health benefits" className={className}>
    <Soft d={HEART} cls="hx-fill-blue-soft" />
    <g className="hx-pin"><path className="hx-fill-coral" d={HEART} /><L d={HEART} />
      <path className="hx-fill-white" d="M74 62h12v10h10v12H86v10H74V84H64V72h10z" /><L d="M74 62h12v10h10v12H86v10H74V84H64V72h10z" n={2} /></g>
    <Sparks x={134} y={40} /><Sparks x={28} y={44} />
  </Spot>
);

export const Timesheet = ({ className }: P) => (
  <Spot title="Timesheet" className={className}>
    <Soft d="M30 38h100a6 6 0 016 6v70a6 6 0 01-6 6H30a6 6 0 01-6-6V44a6 6 0 016-6z" />
    <path className="hx-fill-white" d="M30 38h100a6 6 0 016 6v70a6 6 0 01-6 6H30a6 6 0 01-6-6V44a6 6 0 016-6z" transform="translate(-4 -4)" />
    <L d="M26 34h100a6 6 0 016 6v70a6 6 0 01-6 6H26a6 6 0 01-6-6V40a6 6 0 016-6z" />
    <L d="M20 54h112M52 54v62" n={1} />
    {[["blue", 58, 26], ["coral", 58, 38], ["mint", 58, 50]].map(([c, , w], i) => (
      <g key={i} className="hx-grow" style={{ ...dl(i + 2), transformOrigin: "left" }}><rect className={`hx-fill-${c}`} x={58} y={62 + i * 18} width={(w as number) + 20 * (i % 2)} height={8} rx={3} /></g>
    ))}
    <path className="hx-o" d="M28 66h16M28 84h16M28 102h16" />
    <circle className="hx-fill-white" cx={126} cy={32} r={14} /><circle {...D} cx={126} cy={32} r={14} style={dl(4)} /><L d="M126 24v8l6 4" n={5} />
  </Spot>
);

export const PayrollDone = ({ className }: P) => (
  <Spot title="Payroll processed" className={className}>
    <circle className="hx-fill-blue-soft" cx={85} cy={81} r={38} />
    <circle className="hx-fill-amber" cx={80} cy={76} r={38} /><circle {...D} cx={80} cy={76} r={38} /><circle {...D} cx={80} cy={76} r={29} style={dl(1)} />
    <L d="M68 62h26M68 72h26M72 62c14 0 18 8 14 16-3 5-8 6-14 6l22 18" n={2} />
    <circle className="hx-fill-mint hx-badge-pop" cx={118} cy={118} r={15} /><circle {...D} cx={118} cy={118} r={15} style={dl(4)} /><L d="M111 118l5 5 9-11" n={5} />
    <Sparks x={30} y={44} /><Sparks x={134} y={40} />
  </Spot>
);

export const Feedback = ({ className }: P) => (
  <Spot title="Feedback rating" className={className}>
    <Soft d="M38 40h84a12 12 0 0112 12v36a12 12 0 01-12 12H60l-16 16 2-16h-8a12 12 0 01-12-12V52a12 12 0 0112-12z" />
    <path className="hx-fill-white" d="M38 40h84a12 12 0 0112 12v36a12 12 0 01-12 12H60l-16 16 2-16h-8a12 12 0 01-12-12V52a12 12 0 0112-12z" transform="translate(-3 -3)" />
    <L d="M35 37h84a12 12 0 0112 12v36a12 12 0 01-12 12H57l-16 16 2-16h-8a12 12 0 01-12-12V49a12 12 0 0112-12z" />
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i}><path className={i < 4 ? "hx-fill-amber hx-badge-pop" : "hx-fill-white"} style={dl(i + 2)} d={star(42 + i * 19, 66, 8)} /><path className="hx-o" d={star(42 + i * 19, 66, 8)} /></g>
    ))}
    <Sparks x={132} y={30} />
  </Spot>
);

export const Referral = ({ className }: P) => (
  <Spot title="Employee referral" className={className}>
    <Person x={36} y={84} fill="coral" /><Person x={124} y={84} fill="blue" n={1} />
    <path className="hx-o hx-lane" d="M44 72C62 38 98 38 116 72" style={{ animation: "hx-lane 1.6s linear infinite", strokeDasharray: "5 7" }} />
    <circle className="hx-fill-amber hx-badge-pop" cx={80} cy={46} r={12} /><circle {...D} cx={80} cy={46} r={12} style={dl(3)} /><path className="hx-fill-white" d={star(80, 46, 6)} />
    <Sparks x={80} y={26} />
  </Spot>
);

export const MobileApp = ({ className }: P) => (
  <Spot title="Mobile app" className={className}>
    <rect className="hx-fill-blue-soft" x={57} y={23} width={56} height={112} rx={10} />
    <rect className="hx-fill-white" x={50} y={18} width={56} height={112} rx={10} /><rect {...D} x={50} y={18} width={56} height={112} rx={10} />
    <L d="M70 27h16" n={1} />
    <circle className="hx-fill-coral" cx={78} cy={50} r={9} /><circle {...D} cx={78} cy={50} r={9} style={dl(2)} />
    <L d="M62 72h32M66 82h24" n={3} />
    <rect className="hx-fill-mint hx-badge-pop" x={62} y={96} width={32} height={14} rx={7} style={dl(4)} /><L d="M72 103l4 4 7-8" n={5} />
    <circle className="hx-o" cx={78} cy={121} r={2} />
    <path className="hx-o hx-spark" d="M32 56c-4 8-4 16 0 24M124 56c4 8 4 16 0 24" />
  </Spot>
);

export const Policy = ({ className }: P) => (
  <Spot title="Company policy" className={className}>
    <Soft d="M40 22h54l24 24v84H40z" />
    <path className="hx-fill-white" d="M40 22h54l24 24v84H40z" transform="translate(-3 -3)" />
    <L d="M37 19h54l24 24v84H37zM91 19v24h24" />
    <L d="M50 62h40M50 74h32M50 86h28" n={2} />
    <g transform="translate(112 108)"><path className="hx-fill-coral" d="M0 -22l20 7v18c0 14-9 22-20 28-11-6-20-14-20-28v-18z" /><L d="M0 -22l20 7v18c0 14-9 22-20 28-11-6-20-14-20-28v-18zM-8 2l6 6 12-14" n={4} /></g>
    <Sparks x={30} y={44} />
  </Spot>
);

export const Interview = ({ className }: P) => (
  <Spot title="Video interview" className={className}>
    <Soft d="M32 34h96a8 8 0 018 8v62a8 8 0 01-8 8H32a8 8 0 01-8-8V42a8 8 0 018-8z" />
    <path className="hx-fill-white" d="M32 34h96a8 8 0 018 8v62a8 8 0 01-8 8H32a8 8 0 01-8-8V42a8 8 0 018-8z" transform="translate(-4 -4)" />
    <L d="M28 30h96a8 8 0 018 8v62a8 8 0 01-8 8H28a8 8 0 01-8-8V38a8 8 0 018-8z" />
    <L d="M76 30v78" n={1} />
    <Person x={48} y={56} fill="coral" n={2} /><Person x={104} y={56} fill="blue" n={3} />
    <circle className="hx-fill-mint" cx={66} cy={122} r={5} /><circle className="hx-fill-coral" cx={80} cy={122} r={5} /><circle className="hx-fill-blue" cx={94} cy={122} r={5} />
    <Sparks x={134} y={22} />
  </Spot>
);

export const Shifts = ({ className }: P) => (
  <Spot title="Shift scheduling" className={className}>
    <rect className="hx-fill-blue-soft" x={29} y={41} width={56} height={80} rx={8} />
    <rect {...D} x={24} y={36} width={56} height={80} rx={8} />
    <g className="hx-spin"><circle className="hx-fill-amber" cx={52} cy={64} r={10} /><circle {...D} cx={52} cy={64} r={10} style={dl(1)} /><L d="M52 46v5M52 77v5M34 64h5M65 64h5M39 51l3 3M62 74l3 3M65 51l-3 3M42 74l-3 3" n={2} /></g>
    <L d="M38 98h28M42 106h20" n={3} />
    <rect className="hx-fill-blue" x={89} y={41} width={56} height={80} rx={8} /><rect {...D} x={84} y={36} width={56} height={80} rx={8} style={dl(2)} />
    <path className="hx-fill-white" d="M120 56a14 14 0 1010 22 11 11 0 01-10-22z" /><L d="M120 56a14 14 0 1010 22 11 11 0 01-10-22z" n={4} />
    <path className="hx-o hx-spark" d="M100 52l.01 0M128 96l.01 0M104 90l.01 0" style={{ stroke: "#fff", strokeWidth: 3 }} />
    <L d="M98 98h28M102 106h20" n={5} />
  </Spot>
);

export const SPOT_LIBRARY_3: { id: string; label: string; Component: ComponentType<P> }[] = [
  { id: "offboarding", label: "Offboarding", Component: Offboarding },
  { id: "benefits", label: "Health benefits", Component: Benefits },
  { id: "timesheet", label: "Timesheet", Component: Timesheet },
  { id: "payroll-done", label: "Payroll processed", Component: PayrollDone },
  { id: "feedback", label: "Feedback", Component: Feedback },
  { id: "referral", label: "Referral", Component: Referral },
  { id: "mobile", label: "Mobile app", Component: MobileApp },
  { id: "policy", label: "Policy", Component: Policy },
  { id: "interview", label: "Interview", Component: Interview },
  { id: "shifts", label: "Shifts", Component: Shifts },
];

export function SpotGallery3({ className }: P) {
  return (
    <div className={`hx-spots hx-gallery ${className ?? ""}`}>
      {SPOT_LIBRARY_3.map(({ id, label, Component }) => (
        <figure key={id} className="hx-fig"><Component /><figcaption>{label}</figcaption></figure>
      ))}
    </div>
  );
}
