import type { ComponentType } from "react";
import { D, dl, Sparks, Spot } from "./Spots";
import { Soft, L } from "./SpotLibrary";
import "./hrms-motion.css";

type P = { className?: string };
const PIN = "M80 130C80 130 52 100 52 76a28 28 0 0156 0c0 24-28 54-28 54z";

export const LocationPunch = ({ className }: P) => (
  <Spot title="Location-verified punch" className={className}>
    <ellipse className="hx-fill-blue-soft" cx={80} cy={132} rx={40} ry={11} />
    <ellipse {...D} cx={80} cy={130} rx={40} ry={11} style={dl(0)} /><ellipse {...D} cx={80} cy={130} rx={24} ry={6} style={dl(1)} />
    <g className="hx-pin"><path className="hx-fill-coral" d={PIN} /><L d={PIN} n={2} />
      <circle className="hx-fill-white" cx={80} cy={74} r={11} /><circle {...D} cx={80} cy={74} r={11} style={dl(3)} /><L d="M75 74l4 4 7-8" n={4} /></g>
    <Sparks x={128} y={44} /><Sparks x={34} y={60} />
  </Spot>
);

export const ExpenseClaim = ({ className }: P) => (
  <Spot title="Expense claim" className={className}>
    <rect className="hx-fill-coral" x={42} y={34} width={60} height={34} rx={4} /><rect {...D} x={40} y={32} width={60} height={34} rx={4} style={dl(0)} />
    <path className="hx-o" d="M48 44h20M48 52h12" />
    <Soft d="M28 58h96a8 8 0 018 8v44a8 8 0 01-8 8H36a8 8 0 01-8-8V58z" />
    <path className="hx-fill-white" d="M28 58h96a8 8 0 018 8v44a8 8 0 01-8 8H36a8 8 0 01-8-8V66a8 8 0 018-8z" />
    <L d="M36 58h88a8 8 0 018 8v44a8 8 0 01-8 8H36a8 8 0 01-8-8V66a8 8 0 018-8z" n={2} />
    <rect className="hx-fill-amber" x={102} y={80} width={30} height={20} rx={8} /><rect {...D} x={102} y={80} width={30} height={20} rx={8} style={dl(3)} /><circle className="hx-o" cx={113} cy={90} r={1.5} />
    <Sparks x={132} y={40} />
  </Spot>
);

export const Goals = ({ className }: P) => (
  <Spot title="Goals and targets" className={className}>
    <circle className="hx-fill-blue-soft" cx={79} cy={89} r={40} />
    <circle {...D} cx={74} cy={84} r={40} /><circle className="hx-fill-coral" cx={74} cy={84} r={26} /><circle {...D} cx={74} cy={84} r={26} style={dl(1)} />
    <circle className="hx-fill-white" cx={74} cy={84} r={12} /><circle {...D} cx={74} cy={84} r={12} style={dl(2)} /><circle className="hx-fill-coral" cx={74} cy={84} r={4} />
    <g className="hx-arrow"><path className="hx-o hx-pen" d="M78 80L124 34" style={{ stroke: "var(--o)" }} /><L d="M124 34h-12M124 34v12M118 40h-8M118 40v8" n={4} /></g>
    <Sparks x={132} y={78} />
  </Spot>
);

export const SupportChat = ({ className }: P) => (
  <Spot title="HR helpdesk" className={className}>
    <Soft d="M40 36h52a12 12 0 0112 12v26a12 12 0 01-12 12H58l-16 14 2-14h-4a12 12 0 01-12-12V48a12 12 0 0112-12z" />
    <path className="hx-fill-white" d="M40 36h52a12 12 0 0112 12v26a12 12 0 01-12 12H58l-16 14 2-14h-4a12 12 0 01-12-12V48a12 12 0 0112-12z" />
    <L d="M40 36h52a12 12 0 0112 12v26a12 12 0 01-12 12H58l-16 14 2-14h-4a12 12 0 01-12-12V48a12 12 0 0112-12z" />
    <L d="M42 52h40M42 64h26" n={2} />
    <path className="hx-fill-coral" d="M84 90h40a10 10 0 0110 10v12a10 10 0 01-10 10h-4l2 12-14-12H84a10 10 0 01-10-10v-12a10 10 0 0110-10z" />
    <L d="M84 90h40a10 10 0 0110 10v12a10 10 0 01-10 10h-4l2 12-14-12H84a10 10 0 01-10-10v-12a10 10 0 0110-10z" n={3} />
    {[88, 104, 120].map((x, i) => <circle key={x} className="hx-fill-white hx-dotpulse" style={dl(i)} cx={x} cy={106} r={3} />)}
    <Sparks x={124} y={34} />
  </Spot>
);

export const Holidays = ({ className }: P) => (
  <Spot title="Holiday calendar" className={className}>
    <Soft d="M34 34h92a8 8 0 018 8v76a8 8 0 01-8 8H34a8 8 0 01-8-8V42a8 8 0 018-8z" />
    <path className="hx-fill-white" d="M34 34h92a8 8 0 018 8v76a8 8 0 01-8 8H34a8 8 0 01-8-8V42a8 8 0 018-8z" transform="translate(-2 -2)" />
    <L d="M32 32h92a8 8 0 018 8v76a8 8 0 01-8 8H32a8 8 0 01-8-8V40a8 8 0 018-8z" />
    <path className="hx-fill-coral" d="M25 58V40a7 7 0 017-7h92a7 7 0 017 7v18z" /><L d="M24 58h108M52 24v14M104 24v14" n={2} />
    {[0, 1, 2].flatMap((r) => [0, 1, 2, 3].map((c) => ({ r, c }))).map(({ r, c }) => {
      const hot = r === 1 && c === 2;
      return hot
        ? <g key={`${r}${c}`}><circle className="hx-fill-amber hx-badge-pop" cx={42 + c * 22} cy={74 + r * 18} r={8} /><circle {...D} cx={42 + c * 22} cy={74 + r * 18} r={8} style={dl(5)} /></g>
        : <rect key={`${r}${c}`} className="hx-fill-blue-soft" x={37 + c * 22} y={69 + r * 18} width={10} height={10} rx={2} />;
    })}
    <Sparks x={134} y={26} />
  </Spot>
);

export const Celebration = ({ className }: P) => (
  <Spot title="Birthday and work anniversary" className={className}>
    <Soft d="M40 90h80v34H40z" />
    <rect className="hx-fill-white" x={40} y={90} width={80} height={34} />
    <path className="hx-fill-coral" d="M36 78h88v14c-8 8-12 8-20 0s-12 8-20 0-12 8-20 0-12 8-20 0z" />
    <L d="M36 78h88v14c-8 8-12 8-20 0s-12 8-20 0-12 8-20 0-12 8-20 0zM40 92v32h80V92M28 124h104" />
    {[62, 80, 98].map((x, i) => (
      <g key={x}><L d={`M${x} 78V62`} n={i + 1} /><ellipse className="hx-fill-amber hx-flame" style={dl(i)} cx={x} cy={55} rx={3.5} ry={6} /></g>
    ))}
    <rect className="hx-fill-blue" x={24} y={34} width={8} height={4} rx={1} transform="rotate(30 28 36)" /><rect className="hx-fill-mint" x={128} y={48} width={8} height={4} rx={1} transform="rotate(-25 132 50)" />
    <Sparks x={30} y={60} /><Sparks x={134} y={34} />
  </Spot>
);

const CLOUD = "M48 104a18 18 0 010-36 4 4 0 012 0 30 30 0 0158-4 22 22 0 016 40z";
export const UploadDocs = ({ className }: P) => (
  <Spot title="Upload documents" className={className}>
    <Soft d={CLOUD} />
    <path className="hx-fill-white" d={CLOUD} />
    <L d={CLOUD} />
    <g className="hx-upload"><L d="M80 118V78M64 92l16-16 16 16" n={2} /><circle className="hx-fill-coral" cx={80} cy={118} r={0} /></g>
    <rect className="hx-fill-coral" x={112} y={94} width={22} height={28} rx={3} /><rect {...D} x={110} y={92} width={22} height={28} rx={3} style={dl(3)} /><path className="hx-o" d="M115 102h12M115 108h8" />
    <Sparks x={38} y={44} />
  </Spot>
);

const BELL = "M80 26c-18 0-30 14-30 32v22l-10 14h80l-10-14V58c0-18-12-32-30-32z";
export const Notifications = ({ className }: P) => (
  <Spot title="Notifications" className={className}>
    <g className="hx-swing">
      <Soft d={BELL} cls="hx-fill-amber" />
      <path className="hx-fill-blue-soft" d={BELL} /><L d={BELL} />
      <L d="M70 100a10 10 0 0020 0M80 20v6" n={2} />
    </g>
    <circle className="hx-fill-coral hx-badge-pop" cx={110} cy={38} r={11} /><circle {...D} cx={110} cy={38} r={11} style={dl(3)} />
    <path className="hx-o" d="M110 33v6M110 43h.01" />
    <path className="hx-o hx-spark" d="M26 52c-4 8-4 16 0 24M134 52c4 8 4 16 0 24" />
  </Spot>
);

export const WorkFromHome = ({ className }: P) => (
  <Spot title="Work from home" className={className}>
    <Soft d="M44 78h72v48H44z" />
    <rect className="hx-fill-white" x={44} y={78} width={72} height={48} />
    <L d="M44 78v48h72V78" />
    <path className="hx-fill-coral" d="M26 82L80 34L134 82z" /><L d="M26 82L80 34L134 82z" n={1} />
    <rect className="hx-fill-blue" x={62} y={96} width={36} height={22} rx={2} /><rect {...D} x={62} y={96} width={36} height={22} rx={2} style={dl(3)} />
    <L d="M56 122h48" n={4} /><path className="hx-o" d="M72 106h16" />
    <path className="hx-fill-mint" d="M122 126c0-12 10-16 10-26 6 8 10 14 6 26z" /><L d="M122 126c0-12 10-16 10-26 6 8 10 14 6 26" n={5} />
    <Sparks x={30} y={50} />
  </Spot>
);

export const Analytics = ({ className }: P) => (
  <Spot title="HR analytics" className={className}>
    <L d="M30 28V126H134" />
    {[[40, 94, 30, "blue"], [62, 74, 50, "coral"], [84, 84, 40, "mint"], [106, 54, 70, "amber"]].map(([x, y, h, c], i) => (
      <g key={i} className="hx-grow" style={dl(i + 1)}>
        <rect className={`hx-fill-${c}`} x={x as number} y={y as number} width={16} height={h as number} />
        <rect className="hx-o" x={x as number} y={y as number} width={16} height={h as number} />
      </g>
    ))}
    <L d="M42 80L72 58L92 66L124 36" n={5} />
    <circle className="hx-fill-white" cx={124} cy={36} r={4} /><circle className="hx-o" cx={124} cy={36} r={4} />
    <Sparks x={30} y={44} />
  </Spot>
);

export const SPOT_LIBRARY_2: { id: string; label: string; Component: ComponentType<P> }[] = [
  { id: "location", label: "Location punch", Component: LocationPunch },
  { id: "expense", label: "Expense claim", Component: ExpenseClaim },
  { id: "goals", label: "Goals", Component: Goals },
  { id: "support", label: "Helpdesk", Component: SupportChat },
  { id: "holidays", label: "Holidays", Component: Holidays },
  { id: "celebrate", label: "Celebration", Component: Celebration },
  { id: "upload", label: "Upload docs", Component: UploadDocs },
  { id: "notify", label: "Notifications", Component: Notifications },
  { id: "wfh", label: "Work from home", Component: WorkFromHome },
  { id: "analytics", label: "Analytics", Component: Analytics },
];

export function SpotGallery2({ className }: P) {
  return (
    <div className={`hx-spots hx-gallery ${className ?? ""}`}>
      {SPOT_LIBRARY_2.map(({ id, label, Component }) => (
        <figure key={id} className="hx-fig"><Component /><figcaption>{label}</figcaption></figure>
      ))}
    </div>
  );
}
