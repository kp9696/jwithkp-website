import type { ComponentType } from "react";
import { D, dl, Sparks, Spot } from "./Spots";
import { Soft, L } from "./SpotLibrary";
import "./hrms-motion.css";

type P = { className?: string };
const MINT = { stroke: "#34d399" } as const;

export const Database = ({ className }: P) => (
  <Spot title="Database" className={className}>
    <Soft d="M44 42v60c0 7 16 12 36 12s36-5 36-12V42z" />
    <path className="hx-fill-blue-soft" d="M44 42v60c0 7 16 12 36 12s36-5 36-12V42z" />
    <L d="M44 42v60c0 7 16 12 36 12s36-5 36-12V42M44 62c0 7 16 12 36 12s36-5 36-12M44 82c0 7 16 12 36 12s36-5 36-12" n={1} />
    <ellipse className="hx-fill-coral" cx={80} cy={42} rx={36} ry={12} /><ellipse {...D} cx={80} cy={42} rx={36} ry={12} />
    {[66, 86, 106].map((y, i) => <circle key={y} className="hx-fill-amber hx-dotpulse" style={dl(i)} cx={102} cy={y} r={2.6} />)}
    <Sparks x={134} y={30} />
  </Spot>
);

export const ServerRack = ({ className }: P) => (
  <Spot title="Server rack" className={className}>
    {[26, 58, 90].map((y, i) => (
      <g key={y}>
        <rect className="hx-fill-blue-soft" x={39} y={y + 5} width={92} height={26} rx={5} />
        <rect className="hx-fill-white" x={34} y={y} width={92} height={26} rx={5} /><rect {...D} x={34} y={y} width={92} height={26} rx={5} style={dl(i)} />
        <circle className={i === 1 ? "hx-fill-coral hx-dotpulse" : "hx-fill-mint hx-dotpulse"} style={dl(i)} cx={48} cy={y + 13} r={3.5} />
        <path className="hx-o" d={`M62 ${y + 13}h38M108 ${y + 13}h8`} />
      </g>
    ))}
    <L d="M46 118v10M114 118v10M30 128h100" n={4} />
    <Sparks x={138} y={34} />
  </Spot>
);

const CLOUD = "M48 104a18 18 0 010-36 4 4 0 012 0 30 30 0 0158-4 22 22 0 016 40z";
export const CloudSync = ({ className }: P) => (
  <Spot title="Cloud sync" className={className}>
    <Soft d={CLOUD} />
    <path className="hx-fill-white" d={CLOUD} /><L d={CLOUD} />
    <g className="hx-spin"><L d="M66 88a16 16 0 0124-14M94 80a16 16 0 01-24 14M90 66v8h-8M70 102v-8h8" n={2} /></g>
    <Sparks x={36} y={50} /><Sparks x={134} y={92} />
  </Spot>
);

export const CodeEditor = ({ className }: P) => (
  <Spot title="Code editor" className={className}>
    <Soft d="M32 30h104a8 8 0 018 8v82a8 8 0 01-8 8H32a8 8 0 01-8-8V38a8 8 0 018-8z" />
    <path className="hx-fill-white" d="M32 30h104a8 8 0 018 8v82a8 8 0 01-8 8H32a8 8 0 01-8-8V38a8 8 0 018-8z" transform="translate(-4 -4)" />
    <L d="M28 26h104a8 8 0 018 8v82a8 8 0 01-8 8H28a8 8 0 01-8-8V34a8 8 0 018-8zM20 46h120" />
    <circle className="hx-fill-coral" cx={32} cy={36} r={3} /><circle className="hx-fill-amber" cx={42} cy={36} r={3} /><circle className="hx-fill-mint" cx={52} cy={36} r={3} />
    <path className="hx-o hx-pen" d="M62 70L46 84L62 98M98 70L114 84L98 98" style={{ stroke: "var(--coral)", strokeWidth: 3 }} />
    <L d="M88 66L72 102" n={3} />
    <rect className="hx-fill-blue hx-dotpulse" x={120} y={94} width={4} height={12} />
    <Sparks x={142} y={22} />
  </Spot>
);

export const BugFix = ({ className }: P) => (
  <Spot title="Bug fixed" className={className}>
    <ellipse className="hx-fill-blue-soft" cx={85} cy={89} rx={22} ry={28} />
    <ellipse className="hx-fill-coral" cx={80} cy={84} rx={22} ry={28} /><ellipse {...D} cx={80} cy={84} rx={22} ry={28} />
    <circle className="hx-fill-white" cx={80} cy={50} r={11} /><circle {...D} cx={80} cy={50} r={11} style={dl(1)} />
    <L d="M80 58v52M74 40L66 28M86 40L94 28M58 72L40 64M58 88L38 90M60 104L44 118M102 72L120 64M102 88L122 90M100 104L116 118" n={2} />
    <circle className="hx-fill-white" cx={70} cy={80} r={3.5} /><circle className="hx-fill-white" cx={90} cy={96} r={3.5} />
    <circle className="hx-fill-mint hx-badge-pop" cx={124} cy={44} r={14} /><circle {...D} cx={124} cy={44} r={14} style={dl(4)} /><L d="M117 44l5 5 9-11" n={5} />
    <Sparks x={30} y={44} />
  </Spot>
);

export const Firewall = ({ className }: P) => (
  <Spot title="Firewall" className={className}>
    <g className="hx-flame"><path className="hx-fill-amber" d="M80 14c10 14 22 22 14 40-3 6-10 10-14 10s-11-4-14-10c-8-18 4-26 14-40z" /><L d="M80 14c10 14 22 22 14 40-3 6-10 10-14 10s-11-4-14-10c-8-18 4-26 14-40z" /><path className="hx-fill-coral" d="M80 36c5 7 10 11 6 20-2 3-4 4-6 4s-4-1-6-4c-4-9 1-13 6-20z" /></g>
    <Soft d="M28 72h104v54H28z" />
    <rect className="hx-fill-coral" x={28} y={72} width={104} height={54} /><rect {...D} x={28} y={72} width={104} height={54} style={dl(2)} />
    <L d="M28 90h104M28 108h104M63 72v18M98 72v18M45 90v18M80 90v18M115 90v18M63 108v18M98 108v18" n={3} />
    <Sparks x={134} y={50} />
  </Spot>
);

export const NetworkNodes = ({ className }: P) => {
  const pts: [number, number, string][] = [[80, 28, "blue"], [130, 62, "mint"], [112, 118, "amber"], [48, 118, "blue"], [30, 62, "mint"]];
  return (
    <Spot title="Network" className={className}>
      {pts.map(([x, y], i) => <L key={i} d={`M80 80L${x} ${y}`} n={i} />)}
      {pts.map(([x, y, c], i) => (
        <g key={i}><circle className={`hx-fill-${c}`} cx={x} cy={y} r={10} /><circle {...D} cx={x} cy={y} r={10} style={dl(i + 1)} /></g>
      ))}
      <circle className="hx-fill-coral" cx={80} cy={80} r={15} /><circle {...D} cx={80} cy={80} r={15} style={dl(0)} />
      <circle className="hx-fill-white hx-dotpulse" cx={80} cy={80} r={4} />
      <Sparks x={134} y={30} />
    </Spot>
  );
};

export const ApiConnect = ({ className }: P) => (
  <Spot title="API connection" className={className}>
    <g className="hx-plug">
      <rect className="hx-fill-blue" x={24} y={60} width={44} height={40} rx={6} /><rect {...D} x={24} y={60} width={44} height={40} rx={6} />
      <rect className="hx-fill-white" x={68} y={68} width={18} height={6} rx={2} /><rect {...D} x={68} y={68} width={18} height={6} rx={2} style={dl(2)} />
      <rect className="hx-fill-white" x={68} y={86} width={18} height={6} rx={2} /><rect {...D} x={68} y={86} width={18} height={6} rx={2} style={dl(2)} />
      <L d="M24 80H10" n={1} />
    </g>
    <rect className="hx-fill-coral" x={94} y={60} width={44} height={40} rx={6} /><rect {...D} x={94} y={60} width={44} height={40} rx={6} style={dl(1)} />
    <rect className="hx-fill-white" x={94} y={68} width={14} height={6} rx={2} /><rect className="hx-fill-white" x={94} y={86} width={14} height={6} rx={2} />
    <L d="M138 80h12" n={1} />
    <path className="hx-fill-amber hx-badge-pop" d="M84 36l-10 18h8l-4 16 14-20h-9z" /><L d="M84 36l-10 18h8l-4 16 14-20h-9z" n={4} />
    <Sparks x={40} y={44} />
  </Spot>
);

export const Terminal = ({ className }: P) => (
  <Spot title="Command line" className={className}>
    <Soft d="M32 38h104a8 8 0 018 8v68a8 8 0 01-8 8H32a8 8 0 01-8-8V46a8 8 0 018-8z" />
    <rect className="hx-fill-dark" x={20} y={32} width={120} height={88} rx={8} /><rect {...D} x={20} y={32} width={120} height={88} rx={8} />
    <circle className="hx-fill-coral" cx={32} cy={44} r={3} /><circle className="hx-fill-amber" cx={42} cy={44} r={3} /><circle className="hx-fill-mint" cx={52} cy={44} r={3} />
    <path className="hx-o" d="M36 70l12 10-12 10" style={{ ...MINT, strokeWidth: 3 }} />
    <path className="hx-o hx-dotpulse" d="M58 92h16" style={{ ...MINT, strokeWidth: 3 }} />
    <path className="hx-o" d="M58 70h46M58 80h30" style={{ stroke: "#94a3b8" }} />
    <Sparks x={142} y={26} />
  </Spot>
);

export const DeployRocket = ({ className }: P) => (
  <Spot title="Deployment" className={className}>
    <g className="hx-pin">
      <g className="hx-flame"><path className="hx-fill-amber" d="M70 92c0 16 10 30 10 30s10-14 10-30z" /><L d="M70 92c0 16 10 30 10 30s10-14 10-30" /></g>
      <path className="hx-fill-coral" d="M62 84L44 106L66 98zM98 84L116 106L94 98z" /><L d="M62 84L44 106L66 98M98 84L116 106L94 98" n={1} />
      <path className="hx-fill-white" d="M80 16c20 14 26 42 18 76H62c-8-34-2-62 18-76z" /><L d="M80 16c20 14 26 42 18 76H62c-8-34-2-62 18-76z" n={2} />
      <circle className="hx-fill-blue" cx={80} cy={52} r={9} /><circle {...D} cx={80} cy={52} r={9} style={dl(3)} />
    </g>
    <L d="M24 124h26M110 128h30" n={4} />
    <Sparks x={30} y={54} /><Sparks x={134} y={50} />
  </Spot>
);

export const SPOT_LIBRARY_IT: { id: string; label: string; Component: ComponentType<P> }[] = [
  { id: "database", label: "Database", Component: Database },
  { id: "server", label: "Server rack", Component: ServerRack },
  { id: "cloud-sync", label: "Cloud sync", Component: CloudSync },
  { id: "code", label: "Code editor", Component: CodeEditor },
  { id: "bug", label: "Bug fixed", Component: BugFix },
  { id: "firewall", label: "Firewall", Component: Firewall },
  { id: "network", label: "Network", Component: NetworkNodes },
  { id: "api", label: "API connect", Component: ApiConnect },
  { id: "terminal", label: "Terminal", Component: Terminal },
  { id: "deploy", label: "Deploy", Component: DeployRocket },
];

export function SpotGalleryIT({ className }: P) {
  return (
    <div className={`hx-spots hx-gallery ${className ?? ""}`}>
      {SPOT_LIBRARY_IT.map(({ id, label, Component }) => (
        <figure key={id} className="hx-fig"><Component /><figcaption>{label}</figcaption></figure>
      ))}
    </div>
  );
}
