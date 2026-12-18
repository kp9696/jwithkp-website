import { useId, type ReactNode } from "react";
import "./hrms-motion.css";

/* Original spot illustrations in a loose, hand-drawn line style:
   thin dark outline + flat colour fills that sit slightly off-register. 160×160 viewBox. */
export const D = { pathLength: 1, className: "hx-o hx-d" } as const;
export const dl = (n: number) => ({ ["--d" as string]: `${n * 0.12}s` });

export function Spot({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  const uid = useId();
  return (
    <svg className={`hx-svg hx-spot ${className ?? ""}`} viewBox="0 0 160 160" role="img" aria-labelledby={uid}>
      <title id={uid}>{title}</title>
      <g className="hx-float">{children}</g>
    </svg>
  );
}

export const Sparks = ({ x, y }: { x: number; y: number }) => (
  <g className="hx-o hx-spark" aria-hidden="true">
    <path d={`M${x} ${y}l-4 -5`} /><path d={`M${x + 6} ${y - 2}l2 -6`} style={dl(2)} /><path d={`M${x - 8} ${y + 6}l-6 -1`} style={dl(4)} />
  </g>
);

/** "Review" — performance review clipboard. */
export function ReviewClipboard({ className }: { className?: string }) {
  return (
    <Spot title="Performance review checklist" className={className}>
      <g transform="rotate(8 80 80)">
        <rect className="hx-fill-coral-soft" x={49} y={33} width={72} height={100} rx={5} />
        <rect {...D} x={44} y={28} width={72} height={100} rx={5} style={dl(0)} />
        <rect className="hx-fill-blue" x={67} y={20} width={26} height={15} rx={3} />
        <rect {...D} x={65} y={18} width={26} height={15} rx={3} style={dl(1)} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect {...D} x={54} y={46 + i * 19} width={9} height={9} rx={1.5} style={dl(2 + i)} />
            <path {...D} d={`M70 ${51 + i * 19}h${34 - (i % 2) * 8}`} style={dl(3 + i)} />
          </g>
        ))}
        <path className="hx-o hx-pen" d="M110 100l22 -38" />
        <path className="hx-o hx-fill-mint" d="M106 108l4 -8 5 3z" />
      </g>
      <Sparks x={34} y={52} />
    </Spot>
  );
}

/** Empty state — "no pending tasks". */
export function NoPendingTasks({ className }: { className?: string }) {
  return (
    <Spot title="No pending tasks" className={className}>
      <rect className="hx-fill-blue-soft" x={55} y={27} width={84} height={84} rx={5} />
      <rect {...D} x={50} y={22} width={84} height={84} rx={5} />
      <circle className="hx-fill-coral" cx={59} cy={31} r={2.4} /><circle className="hx-fill-blue" cx={67} cy={31} r={2.4} /><circle className="hx-fill-mint" cx={75} cy={31} r={2.4} />
      <path {...D} d="M60 42h30M60 50h22" style={dl(2)} />
      <path className="hx-fill-blue" d="M94 62c0 -10 8 -14 16 -12 6 2 8 8 6 14 -4 -6 -14 -4 -22 -2z" />
      <circle {...D} cx={104} cy={64} r={10} style={dl(3)} />
      <path {...D} d="M82 106c0 -18 40 -18 40 0" style={dl(4)} />
      <circle className="hx-fill-coral hx-lens" cx={62} cy={88} r={22} />
      <circle {...D} cx={60} cy={86} r={22} style={dl(5)} />
      <path className="hx-o hx-handle" d="M44 104l-20 24" />
      <Sparks x={142} y={46} />
    </Spot>
  );
}

/** Attendance — punch clock with confirmation badge. */
export function PunchClock({ className }: { className?: string }) {
  return (
    <Spot title="Attendance punch confirmed" className={className}>
      <circle className="hx-fill-blue-soft" cx={86} cy={90} r={40} />
      <circle {...D} cx={80} cy={84} r={40} />
      <circle {...D} cx={80} cy={84} r={32} style={dl(1)} />
      <path {...D} d="M80 84V62M80 84l15 9" style={dl(3)} />
      <circle className="hx-fill-coral" cx={80} cy={84} r={3} />
      {[0, 90, 180, 270].map((a) => (
        <path key={a} className="hx-o" d="M80 48v4" transform={`rotate(${a} 80 84)`} />
      ))}
      <circle className="hx-fill-coral hx-badge-pop" cx={120} cy={46} r={14} />
      <circle {...D} cx={118} cy={44} r={14} style={dl(5)} />
      <path {...D} d="M111 44l5 5 9 -10" style={dl(6)} />
      <path className="hx-o" d="M30 134c20 -4 40 -2 100 -3" />
      <Sparks x={30} y={60} />
    </Spot>
  );
}

export function SpotIllustrations({ className }: { className?: string }) {
  return (
    <div className={`hx-spots ${className ?? ""}`}>
      <ReviewClipboard /><NoPendingTasks /><PunchClock />
    </div>
  );
}
