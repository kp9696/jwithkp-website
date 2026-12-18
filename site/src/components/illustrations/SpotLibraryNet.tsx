import type { ComponentType } from "react";
import { D, dl, Sparks, Spot } from "./Spots";
import { L } from "./SpotLibrary";
import "./hrms-motion.css";

type P = { className?: string };
const FLOW = { strokeDasharray: "3 4", animation: "hx-lane 1.2s linear infinite" } as const;
const Led = ({ x, y, c = "mint", d = 0 }: { x: number; y: number; c?: string; d?: number }) => (
  <circle className={`hx-fill-${c} hx-dotpulse`} style={dl(d)} cx={x} cy={y} r={2.4} />
);
const Box = ({ x, y, w, h, r = 6, n = 0, fill = "white" }: { x: number; y: number; w: number; h: number; r?: number; n?: number; fill?: string }) => (
  <g>
    <rect className="hx-fill-blue-soft" x={x + 4} y={y + 4} width={w} height={h} rx={r} />
    <rect className={`hx-fill-${fill}`} x={x} y={y} width={w} height={h} rx={r} /><rect {...D} x={x} y={y} width={w} height={h} rx={r} style={dl(n)} />
  </g>
);

export const NetworkSwitch = ({ className }: P) => (
  <Spot title="Network switch" className={className}>
    <path className="hx-o" d="M52 90v18c0 10-10 12-10 22M76 90v22c0 8 6 10 6 18M100 90v14c0 10 12 12 12 26" style={{ stroke: "var(--blue)", strokeWidth: 2.4 }} />
    <path className="hx-o" d="M64 90v16c0 8-6 14-6 24M88 90v12c0 8 10 10 10 28" style={{ stroke: "var(--coral)", strokeWidth: 2.4 }} />
    <Box x={14} y={56} w={132} h={36} r={5} />
    <rect className="hx-fill-coral" x={22} y={64} width={14} height={20} rx={2} /><rect {...D} x={22} y={64} width={14} height={20} rx={2} style={dl(1)} />
    <Led x={29} y={74} c="white" />
    {Array.from({ length: 8 }, (_, i) => (
      <g key={i}><rect className="hx-fill-dark" x={46 + i * 12} y={72} width={9} height={11} rx={1.5} /><Led x={50.5 + i * 12} y={66} c={i % 3 === 1 ? "amber" : "mint"} d={i * 0.15} /></g>
    ))}
    <L d="M10 62v24M150 62v24" n={2} />
    <Sparks x={140} y={42} />
  </Spot>
);

export const Router = ({ className }: P) => (
  <Spot title="Wi-Fi router" className={className}>
    <path className="hx-o hx-spark" d="M62 52a26 26 0 0136 0M68 62a17 17 0 0124 0" />
    <circle className="hx-fill-coral hx-dotpulse" cx={80} cy={70} r={3} />
    <rect className="hx-fill-coral" x={34} y={44} width={8} height={46} rx={4} transform="rotate(-14 38 90)" /><rect {...D} x={34} y={44} width={8} height={46} rx={4} transform="rotate(-14 38 90)" style={dl(0)} />
    <rect className="hx-fill-coral" x={118} y={44} width={8} height={46} rx={4} transform="rotate(14 122 90)" /><rect {...D} x={118} y={44} width={8} height={46} rx={4} transform="rotate(14 122 90)" style={dl(0)} />
    <Box x={20} y={86} w={120} h={32} r={10} n={1} />
    {[38, 52, 66, 80].map((x, i) => <Led key={x} x={x} y={102} c={i === 3 ? "amber" : "mint"} d={i * 0.2} />)}
    {[100, 112, 124].map((x) => <rect key={x} className="hx-fill-dark" x={x - 4} y={97} width={8} height={10} rx={1.5} />)}
    <path className="hx-o" d="M140 102h8c6 0 6 14 0 14" style={{ stroke: "var(--blue)", strokeWidth: 2.4 }} />
    <L d="M30 124v3M130 124v3" n={3} />
    <Sparks x={138} y={40} />
  </Spot>
);

export const AccessPoint = ({ className }: P) => (
  <Spot title="Wireless access point" className={className}>
    <L d="M24 22h112" />
    <rect className="hx-fill-blue-soft" x={68} y={22} width={24} height={8} /><L d="M68 22v8h24v-8M80 30v8" n={1} />
    <ellipse className="hx-fill-blue-soft" cx={84} cy={54} rx={38} ry={9} />
    <path className="hx-fill-white" d="M42 50c0-14 14-20 38-20s38 6 38 20z" transform="translate(-2 0)" /><L d="M40 50c0-14 14-20 38-20s38 6 38 20" n={2} />
    <ellipse className="hx-fill-white" cx={78} cy={50} rx={38} ry={8} /><ellipse {...D} cx={78} cy={50} rx={38} ry={8} style={dl(3)} />
    <Led x={78} y={42} />
    <path className="hx-o hx-spark" d="M60 74c10 8 26 8 36 0" /><path className="hx-o hx-spark" style={dl(2)} d="M50 86c16 12 40 12 56 0" /><path className="hx-o hx-spark" style={dl(4)} d="M40 98c22 18 54 18 76 0" />
    <circle className="hx-fill-coral" cx={78} cy={118} r={4} />
    <Sparks x={134} y={50} />
  </Spot>
);

export const DesktopComputer = ({ className }: P) => (
  <Spot title="Desktop computer" className={className}>
    <Box x={14} y={28} w={84} h={58} r={5} />
    <rect className="hx-fill-blue-soft" x={20} y={34} width={72} height={46} rx={2} />
    <rect className="hx-fill-coral" x={24} y={38} width={26} height={8} rx={2} />
    <L d="M24 54h30M24 62h22M24 70h28" n={1} />
    <rect className="hx-fill-mint" x={62} y={52} width={7} height={22} /><rect className="hx-fill-amber" x={72} y={60} width={7} height={14} /><rect className="hx-fill-blue" x={82} y={46} width={7} height={28} />
    <L d="M56 86v12M42 100h28" n={2} />
    <Box x={14} y={110} w={64} h={11} r={3} n={3} /><path className="hx-o" d="M22 116h48" style={{ strokeDasharray: "1 4" }} />
    <ellipse className="hx-fill-coral" cx={92} cy={116} rx={6} ry={8} /><ellipse {...D} cx={92} cy={116} rx={6} ry={8} style={dl(4)} />
    <Box x={108} y={28} w={38} h={92} r={5} n={2} />
    <rect className="hx-fill-dark" x={114} y={36} width={26} height={5} rx={1} /><rect className="hx-fill-dark" x={114} y={46} width={26} height={5} rx={1} />
    <circle className="hx-fill-amber" cx={127} cy={100} r={5} /><circle {...D} cx={127} cy={100} r={5} style={dl(5)} /><Led x={127} y={112} />
    <path className="hx-o" d="M116 62h22M116 68h22M116 74h22M116 80h22" />
    <Sparks x={142} y={20} />
  </Spot>
);

export const Laptop = ({ className }: P) => (
  <Spot title="Laptop" className={className}>
    <Box x={32} y={30} w={96} h={64} r={6} />
    <rect className="hx-fill-blue-soft" x={38} y={36} width={84} height={50} rx={2} />
    <circle className="hx-o" cx={80} cy={33} r={1} />
    <path className="hx-fill-coral" d="M44 76l14-16 12 10 14-18 24 24z" /><L d="M44 76l14-16 12 10 14-18 24 24" n={1} />
    <circle className="hx-fill-amber" cx={104} cy={50} r={6} />
    <path className="hx-fill-white" d="M16 98h128l-10 18a4 4 0 01-4 2H30a4 4 0 01-4-2z" /><L d="M16 98h128l-10 18a4 4 0 01-4 2H30a4 4 0 01-4-2zM62 98v4h36v-4" n={2} />
    <path className="hx-o" d="M44 108h72" style={{ strokeDasharray: "1 4" }} />
    <Sparks x={138} y={30} />
  </Spot>
);

export const Modem = ({ className }: P) => (
  <Spot title="Modem" className={className}>
    <circle className="hx-fill-blue-soft" cx={34} cy={42} r={14} /><circle {...D} cx={32} cy={40} r={14} /><L d="M18 40h28M32 26c-8 8-8 20 0 28M32 26c8 8 8 20 0 28" n={1} />
    <path className="hx-o" d="M46 46C60 52 60 60 70 64" style={FLOW} />
    <Box x={66} y={34} w={58} h={88} r={8} n={1} />
    {[48, 60, 72].map((y, i) => <g key={y}><Led x={78} y={y} c={i === 2 ? "amber" : "mint"} d={i * 0.3} /><path className="hx-o" d={`M88 ${y}h26`} /></g>)}
    <L d="M76 90h40M76 98h40M76 106h40" n={3} />
    <path className="hx-o" d="M95 122v10c0 6-20 6-30 6" style={{ stroke: "var(--coral)", strokeWidth: 2.4 }} />
    <Sparks x={134} y={36} />
  </Spot>
);

export const PatchPanel = ({ className }: P) => {
  const cols = ["coral", "blue", "amber", "mint", "coral", "blue"];
  return (
    <Spot title="Patch panel" className={className}>
      <Box x={10} y={34} w={140} h={38} r={4} />
      <L d="M10 44v18M150 44v18" n={1} />
      {Array.from({ length: 12 }, (_, i) => (
        <g key={i}><rect className="hx-fill-dark" x={20 + i * 10.5} y={46} width={8} height={11} rx={1.5} /><path className="hx-o" d={`M${24 + i * 10.5} 62v3`} /></g>
      ))}
      {cols.map((c, i) => (
        <path key={i} className="hx-o" d={`M${24 + i * 21} 57V68c0 16 ${(i - 2.5) * 3} 20 ${(i - 2.5) * 3} 50`} style={{ stroke: `var(--${c})`, strokeWidth: 2.4 }} />
      ))}
      <Box x={10} y={78} w={140} h={14} r={3} n={2} />
      <path className="hx-o" d="M30 85h20M70 85h20M110 85h20" />
      <Sparks x={140} y={26} />
    </Spot>
  );
};

export const Printer = ({ className }: P) => (
  <Spot title="Network printer" className={className}>
    <Box x={48} y={30} w={64} h={32} r={3} n={0} />
    <L d="M58 42h44M58 50h30" n={1} />
    <Box x={20} y={58} w={120} h={48} r={8} n={1} />
    <rect className="hx-fill-mint" x={100} y={68} width={28} height={12} rx={2} /><rect {...D} x={100} y={68} width={28} height={12} rx={2} style={dl(2)} />
    <Led x={108} y={74} c="white" /><path className="hx-o" d="M114 74h8" />
    <circle className="hx-fill-coral" cx={34} cy={72} r={4} /><circle className="hx-fill-amber" cx={46} cy={72} r={4} />
    <path className="hx-o" d="M28 94h104" />
    <g className="hx-upload"><rect className="hx-fill-white" x={50} y={98} width={60} height={26} /><L d="M50 124V98h60v26M60 108h40M60 116h26" n={3} /></g>
    <Sparks x={138} y={36} />
  </Spot>
);

export const Nas = ({ className }: P) => (
  <Spot title="Network storage" className={className}>
    <Box x={38} y={22} w={84} h={104} r={8} />
    {[0, 1, 2, 3].map((i) => (
      <g key={i}>
        <rect className={i === 1 ? "hx-fill-coral" : "hx-fill-blue-soft"} x={46} y={30 + i * 23} width={68} height={17} rx={3} /><rect {...D} x={46} y={30 + i * 23} width={68} height={17} rx={3} style={dl(i)} />
        <path className="hx-o" d={`M54 ${38.5 + i * 23}h24`} /><Led x={104} y={38.5 + i * 23} c={i === 1 ? "white" : "mint"} d={i * 0.25} />
      </g>
    ))}
    <L d="M48 130v6M112 130v6M40 136h80" n={4} />
    <circle className="hx-fill-amber" cx={126} cy={36} r={0} />
    <Sparks x={134} y={32} /><Sparks x={26} y={110} />
  </Spot>
);

export const NetworkTopology = ({ className }: P) => (
  <Spot title="Network topology" className={className}>
    <path className="hx-fill-white" d="M62 28a8 8 0 010-14 10 10 0 0118-3 9 9 0 0113 5 7 7 0 011 12z" transform="translate(0 2)" /><L d="M62 30a8 8 0 010-14 10 10 0 0118-3 9 9 0 0113 5 7 7 0 011 12z" />
    <path className="hx-o" d="M80 32V44M80 56V68M56 80V92H28V102M80 80V98M104 80V92H132V102" style={FLOW} />
    <rect className="hx-fill-coral" x={60} y={44} width={40} height={12} rx={4} /><rect {...D} x={60} y={44} width={40} height={12} rx={4} style={dl(1)} />
    <Led x={68} y={50} c="white" /><Led x={76} y={50} c="white" d={0.2} />
    <rect className="hx-fill-blue" x={40} y={68} width={80} height={12} rx={3} /><rect {...D} x={40} y={68} width={80} height={12} rx={3} style={dl(2)} />
    {[48, 58, 68, 78, 88, 98, 108].map((x) => <rect key={x} className="hx-fill-white" x={x} y={72} width={5} height={4} rx={1} />)}
    <rect className="hx-fill-blue-soft" x={12} y={102} width={32} height={20} rx={3} /><rect {...D} x={12} y={102} width={32} height={20} rx={3} style={dl(3)} /><L d="M22 128h12M28 122v6" n={3} />
    <path className="hx-fill-white" d="M64 112c0-8 8-12 16-12s16 4 16 12z" /><L d="M64 112c0-8 8-12 16-12s16 4 16 12zM66 116c8 6 20 6 28 0" n={4} />
    <rect className="hx-fill-blue-soft" x={118} y={102} width={30} height={18} rx={3} /><rect {...D} x={118} y={102} width={30} height={18} rx={3} style={dl(5)} /><L d="M112 124h42" n={5} />
    <Sparks x={140} y={40} />
  </Spot>
);

export const SPOT_LIBRARY_NET: { id: string; label: string; Component: ComponentType<P> }[] = [
  { id: "switch", label: "Network switch", Component: NetworkSwitch },
  { id: "router", label: "Router", Component: Router },
  { id: "ap", label: "Access point", Component: AccessPoint },
  { id: "desktop", label: "Computer", Component: DesktopComputer },
  { id: "laptop", label: "Laptop", Component: Laptop },
  { id: "modem", label: "Modem", Component: Modem },
  { id: "patch", label: "Patch panel", Component: PatchPanel },
  { id: "printer", label: "Printer", Component: Printer },
  { id: "nas", label: "NAS storage", Component: Nas },
  { id: "topology", label: "Network topology", Component: NetworkTopology },
];

export function SpotGalleryNet({ className }: P) {
  return (
    <div className={`hx-spots hx-gallery ${className ?? ""}`}>
      {SPOT_LIBRARY_NET.map(({ id, label, Component }) => (
        <figure key={id} className="hx-fig"><Component /><figcaption>{label}</figcaption></figure>
      ))}
    </div>
  );
}

