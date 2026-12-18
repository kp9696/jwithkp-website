import type { ComponentType } from "react";
import { D, dl, Sparks, Spot } from "./Spots";
import { Soft, L } from "./SpotLibrary";
import "./hrms-motion.css";

type P = { className?: string };
const DASH = (a = "3 4") => ({ strokeDasharray: a }) as const;

export const HelpdeskTicket = ({ className }: P) => (
  <Spot title="Support ticket" className={className}>
    <Soft d="M30 34h100a8 8 0 018 8v68a8 8 0 01-8 8H30a8 8 0 01-8-8V42a8 8 0 018-8z" />
    <rect className="hx-fill-white" x={22} y={34} width={116} height={84} rx={8} /><rect {...D} x={22} y={34} width={116} height={84} rx={8} />
    <path className="hx-o" d="M70 40v72" style={DASH()} />
    <circle className="hx-fill-coral" cx={46} cy={64} r={12} /><circle {...D} cx={46} cy={64} r={12} style={dl(1)} />
    <L d="M33 62a13 13 0 0126 0M59 62v9l-6 3M32 98c0-10 28-10 28 0" n={2} />
    <L d="M80 56h46M80 68h34M80 80h40" n={3} />
    <rect className="hx-fill-mint" x={80} y={94} width={38} height={14} rx={7} /><rect {...D} x={80} y={94} width={38} height={14} rx={7} style={dl(4)} /><L d="M91 101l3 3 6-7" n={5} />
    <circle className="hx-fill-coral hx-badge-pop" cx={132} cy={34} r={11} /><circle {...D} cx={132} cy={34} r={11} style={dl(5)} /><path className="hx-o" d="M132 29v6M132 39h.01" />
    <Sparks x={30} y={26} />
  </Spot>
);

export const VpnTunnel = ({ className }: P) => (
  <Spot title="Secure VPN tunnel" className={className}>
    <rect className="hx-fill-blue-soft" x={17} y={69} width={34} height={24} rx={3} /><rect {...D} x={14} y={66} width={34} height={24} rx={3} />
    <L d="M8 94h46" n={1} />
    <rect className="hx-fill-white" x={112} y={56} width={36} height={46} rx={4} /><rect {...D} x={112} y={56} width={36} height={46} rx={4} style={dl(1)} />
    <path className="hx-o" d="M118 68h24M118 80h24M118 92h24" /><circle className="hx-fill-mint hx-dotpulse" cx={122} cy={68} r={2} /><circle className="hx-fill-coral hx-dotpulse" cx={122} cy={80} r={2} />
    <L d="M50 72h60M50 88h60" n={2} />
    <circle className="hx-fill-amber hx-dotpulse" cx={62} cy={80} r={3} /><circle className="hx-fill-amber hx-dotpulse" style={dl(3)} cx={98} cy={80} r={3} />
    <path className="hx-fill-coral" d="M80 46l20 7v16c0 14-9 22-20 28-11-6-20-14-20-28V53z" transform="translate(0 6)" /><L d="M80 52l20 7v16c0 14-9 22-20 28-11-6-20-14-20-28V59z" n={3} />
    <rect className="hx-fill-white" x={72} y={74} width={16} height={13} rx={2} /><L d="M75 74v-4a5 5 0 0110 0v4" n={4} />
    <Sparks x={134} y={42} />
  </Spot>
);

export const BackupRestore = ({ className }: P) => (
  <Spot title="Backup and restore" className={className}>
    <Soft d="M34 66h92a8 8 0 018 8v34a8 8 0 01-8 8H34a8 8 0 01-8-8V74a8 8 0 018-8z" />
    <rect className="hx-fill-white" x={26} y={62} width={104} height={50} rx={8} /><rect {...D} x={26} y={62} width={104} height={50} rx={8} />
    <circle className="hx-fill-blue-soft" cx={56} cy={87} r={16} /><circle {...D} cx={56} cy={87} r={16} style={dl(1)} /><circle className="hx-fill-blue" cx={56} cy={87} r={5} /><circle {...D} cx={56} cy={87} r={5} style={dl(2)} />
    <L d="M84 80h36M84 92h24" n={2} />
    <circle className="hx-fill-mint hx-dotpulse" cx={118} cy={102} r={3} />
    <circle className="hx-fill-mint hx-badge-pop" cx={122} cy={50} r={20} /><circle {...D} cx={122} cy={50} r={20} style={dl(3)} />
    <L d="M112 50l7 7 12-14" n={4} />
    <Sparks x={32} y={44} />
  </Spot>
);

export const SslLock = ({ className }: P) => (
  <Spot title="Secure HTTPS connection" className={className}>
    <Soft d="M28 28h104a8 8 0 018 8v78a8 8 0 01-8 8H28a8 8 0 01-8-8V36a8 8 0 018-8z" />
    <rect className="hx-fill-white" x={20} y={28} width={120} height={92} rx={8} /><rect {...D} x={20} y={28} width={120} height={92} rx={8} />
    <rect className="hx-fill-mint" x={30} y={38} width={100} height={16} rx={8} /><rect {...D} x={30} y={38} width={100} height={16} rx={8} style={dl(1)} />
    <rect className="hx-fill-white" x={37} y={44} width={8} height={7} rx={1} /><L d="M39 44v-2a2 2 0 014 0v2M54 46h40" n={2} />
    <L d="M30 70h20M30 82h16M110 70h20M114 82h16M30 94h22M108 94h22" n={3} />
    <rect className="hx-fill-coral" x={64} y={80} width={32} height={26} rx={4} /><rect {...D} x={64} y={80} width={32} height={26} rx={4} style={dl(4)} />
    <L d="M70 80V72a10 10 0 0120 0v8" n={5} /><circle className="hx-fill-white" cx={80} cy={91} r={3} /><path className="hx-o" d="M80 93v5" />
    <Sparks x={140} y={24} />
  </Spot>
);

export const CiCdPipeline = ({ className }: P) => (
  <Spot title="CI/CD pipeline" className={className}>
    <L d="M16 36h128" />
    {[28, 58, 88, 118].map((x, i) => <circle key={x} className={i % 2 ? "hx-fill-coral" : "hx-fill-blue"} cx={x} cy={36} r={5} />)}
    <path className="hx-o hx-lane" d="M118 41V64" style={{ strokeDasharray: "3 4" }} />
    <path className="hx-o hx-lane" d="M52 92h12M96 92h12" style={{ strokeDasharray: "3 4", animation: "hx-lane 1.2s linear infinite", strokeDashoffset: 0 }} />
    {[[36, "blue"], [80, "amber"], [124, "mint"]].map(([x, c], i) => (
      <g key={i}><circle className={`hx-fill-${c}`} cx={x as number} cy={92} r={17} /><circle {...D} cx={x as number} cy={92} r={17} style={dl(i + 1)} /></g>
    ))}
    <L d="M36 83l8 4v10l-8 4-8-4V87zM28 87l8 4 8-4M36 91v10" n={2} />
    <L d="M72 92l6 6 10-12" n={3} />
    <L d="M124 102V82M116 90l8-8 8 8" n={4} />
    <rect className="hx-fill-blue-soft" x={20} y={116} width={32} height={5} rx={2} /><rect className="hx-fill-amber" x={64} y={116} width={32} height={5} rx={2} /><rect className="hx-fill-mint" x={108} y={116} width={32} height={5} rx={2} />
    <Sparks x={140} y={60} />
  </Spot>
);

export const MonitoringDashboard = ({ className }: P) => (
  <Spot title="Monitoring dashboard" className={className}>
    <Soft d="M24 32h112a6 6 0 016 6v66a6 6 0 01-6 6H24a6 6 0 01-6-6V38a6 6 0 016-6z" />
    <rect className="hx-fill-white" x={18} y={26} width={124} height={84} rx={6} /><rect {...D} x={18} y={26} width={124} height={84} rx={6} />
    <L d="M64 110v12M96 110v12M50 122h60M18 40h124" n={1} />
    <circle className="hx-fill-coral hx-dotpulse" cx={28} cy={33} r={2.5} /><circle className="hx-fill-mint" cx={37} cy={33} r={2.5} />
    <path className="hx-o" d="M28 78a16 16 0 0132 0" style={{ stroke: "#e2e8f0", strokeWidth: 5 }} /><L d="M28 78a16 16 0 0120-15" n={2} />
    <path className="hx-o hx-pen" d="M44 78L52 66" style={{ stroke: "var(--coral)" }} />
    <path className="hx-fill-blue-soft" d="M72 88L84 72L94 78L108 56L130 64V88z" /><L d="M72 88L84 72L94 78L108 56L130 64" n={3} />
    <circle className="hx-fill-white" cx={108} cy={56} r={3.5} /><circle className="hx-o" cx={108} cy={56} r={3.5} />
    <rect className="hx-fill-mint" x={28} y={94} width={22} height={6} rx={3} /><rect className="hx-fill-coral" x={56} y={94} width={22} height={6} rx={3} /><rect className="hx-fill-blue" x={84} y={94} width={22} height={6} rx={3} />
    <Sparks x={146} y={24} />
  </Spot>
);

export const DevDesk = ({ className }: P) => (
  <Spot title="Developer workstation" className={className}>
    <L d="M12 124h136" />
    <rect className="hx-fill-blue-soft" x={49} y={44} width={62} height={44} rx={4} />
    <rect className="hx-fill-white" x={44} y={38} width={62} height={44} rx={4} /><rect {...D} x={44} y={38} width={62} height={44} rx={4} style={dl(1)} />
    <path className="hx-o hx-pen" d="M52 52h16M52 62h26M60 72h20" style={{ stroke: "var(--coral)", strokeWidth: 2.4 }} /><path className="hx-o" d="M72 52h18M84 62h12" />
    <L d="M75 82v18M60 102h30" n={2} />
    <rect className="hx-fill-amber" x={36} y={110} width={52} height={9} rx={3} /><rect {...D} x={36} y={110} width={52} height={9} rx={3} style={dl(3)} />
    <rect className="hx-fill-coral" x={116} y={102} width={16} height={20} rx={3} /><rect {...D} x={116} y={102} width={16} height={20} rx={3} style={dl(4)} /><L d="M132 108h4a4 4 0 010 8h-4" n={4} />
    <path className="hx-o hx-spark" d="M120 96c-3-4 3-6 0-10M128 96c-3-4 3-6 0-10" />
    <path className="hx-fill-mint" d="M24 124l-3-16h18l-3 16z" /><L d="M24 124l-3-16h18l-3 16z" n={5} />
    <path className="hx-fill-mint" d="M30 108c-10-2-12-12-8-18 8 2 10 10 8 18zM30 108c8-2 14-10 10-18-8 2-12 10-10 18z" /><L d="M30 108c-10-2-12-12-8-18 8 2 10 10 8 18zM30 108c8-2 14-10 10-18-8 2-12 10-10 18z" n={5} />
  </Spot>
);

export const Containers = ({ className }: P) => (
  <Spot title="Containers" className={className}>
    {[[46, "blue"], [78, "coral"]].map(([x, c], i) => (
      <g key={i}><rect className={`hx-fill-${c}`} x={x as number} y={44} width={30} height={22} /><rect {...D} x={x as number} y={44} width={30} height={22} style={dl(i)} /><path className="hx-o" d={`M${(x as number) + 8} 44v22M${(x as number) + 15} 44v22M${(x as number) + 22} 44v22`} /></g>
    ))}
    {[[30, "coral"], [62, "amber"], [94, "mint"]].map(([x, c], i) => (
      <g key={i}><rect className={`hx-fill-${c}`} x={x as number} y={66} width={30} height={22} /><rect {...D} x={x as number} y={66} width={30} height={22} style={dl(i + 2)} /><path className="hx-o" d={`M${(x as number) + 8} 66v22M${(x as number) + 15} 66v22M${(x as number) + 22} 66v22`} /></g>
    ))}
    <path className="hx-fill-blue-soft" d="M20 94h124l-16 20H36z" transform="translate(4 3)" />
    <path className="hx-fill-blue" d="M20 94h124l-16 20H36z" /><L d="M20 94h124l-16 20H36z" n={5} />
    <path className="hx-o" d="M12 126c8-5 14 5 22 0s14 5 22 0 14 5 22 0 14 5 22 0 14 5 22 0 14 5 22 0" />
    <Sparks x={134} y={44} />
  </Spot>
);

export const SsoLogin = ({ className }: P) => (
  <Spot title="Single sign-on" className={className}>
    <Soft d="M44 24h82a10 10 0 0110 10v82a10 10 0 01-10 10H44a10 10 0 01-10-10V34a10 10 0 0110-10z" />
    <rect className="hx-fill-white" x={34} y={24} width={92} height={100} rx={10} /><rect {...D} x={34} y={24} width={92} height={100} rx={10} />
    <circle className="hx-fill-coral" cx={80} cy={50} r={12} /><circle {...D} cx={80} cy={50} r={12} style={dl(1)} /><L d="M64 76c0-14 32-14 32 0" n={2} />
    <rect className="hx-fill-blue-soft" x={48} y={80} width={64} height={12} rx={6} /><rect {...D} x={48} y={80} width={64} height={12} rx={6} style={dl(3)} />
    <circle className="hx-fill-blue hx-dotpulse" cx={58} cy={86} r={2} /><circle className="hx-fill-blue hx-dotpulse" style={dl(1)} cx={66} cy={86} r={2} /><circle className="hx-fill-blue hx-dotpulse" style={dl(2)} cx={74} cy={86} r={2} />
    <rect className="hx-fill-mint" x={48} y={100} width={64} height={14} rx={7} /><rect {...D} x={48} y={100} width={64} height={14} rx={7} style={dl(4)} />
    <g className="hx-arrow"><circle className="hx-fill-amber" cx={124} cy={104} r={9} /><circle {...D} cx={124} cy={104} r={9} style={dl(5)} /><L d="M130 110l16 16M140 120l5-5" n={6} /></g>
    <Sparks x={28} y={36} />
  </Spot>
);

export const ChatBot = ({ className }: P) => (
  <Spot title="Assistant bot" className={className}>
    <L d="M80 56V44" />
    <circle className="hx-fill-coral hx-dotpulse" cx={80} cy={40} r={5} />
    <rect className="hx-fill-coral" x={30} y={74} width={10} height={22} rx={3} /><rect {...D} x={30} y={74} width={10} height={22} rx={3} style={dl(1)} />
    <rect className="hx-fill-coral" x={120} y={74} width={10} height={22} rx={3} /><rect {...D} x={120} y={74} width={10} height={22} rx={3} style={dl(1)} />
    <Soft d="M48 62h64a14 14 0 0114 14v26a14 14 0 01-14 14H48a14 14 0 01-14-14V76a14 14 0 0114-14z" />
    <rect className="hx-fill-white" x={40} y={56} width={80} height={60} rx={14} /><rect {...D} x={40} y={56} width={80} height={60} rx={14} style={dl(2)} />
    <g className="hx-blink"><circle className="hx-fill-blue" cx={62} cy={84} r={8} /><circle className="hx-fill-white" cx={64} cy={82} r={2.5} /></g>
    <g className="hx-blink"><circle className="hx-fill-blue" cx={98} cy={84} r={8} /><circle className="hx-fill-white" cx={100} cy={82} r={2.5} /></g>
    <circle {...D} cx={62} cy={84} r={8} style={dl(3)} /><circle {...D} cx={98} cy={84} r={8} style={dl(3)} />
    <L d="M68 102q12 8 24 0" n={4} />
    <path className="hx-fill-blue" d="M104 14h36a8 8 0 018 8v12a8 8 0 01-8 8h-4l2 8-12-8h-22a8 8 0 01-8-8V22a8 8 0 018-8z" transform="translate(-6 -4) scale(.9)" />
    <circle className="hx-fill-white hx-dotpulse" cx={110} cy={24} r={2} /><circle className="hx-fill-white hx-dotpulse" style={dl(1)} cx={118} cy={24} r={2} /><circle className="hx-fill-white hx-dotpulse" style={dl(2)} cx={126} cy={24} r={2} />
  </Spot>
);

export const SPOT_LIBRARY_IT_2: { id: string; label: string; Component: ComponentType<P> }[] = [
  { id: "ticket", label: "Support ticket", Component: HelpdeskTicket },
  { id: "vpn", label: "VPN tunnel", Component: VpnTunnel },
  { id: "backup", label: "Backup & restore", Component: BackupRestore },
  { id: "ssl", label: "SSL / HTTPS", Component: SslLock },
  { id: "cicd", label: "CI/CD pipeline", Component: CiCdPipeline },
  { id: "monitor", label: "Monitoring", Component: MonitoringDashboard },
  { id: "devdesk", label: "Dev workstation", Component: DevDesk },
  { id: "containers", label: "Containers", Component: Containers },
  { id: "sso", label: "Single sign-on", Component: SsoLogin },
  { id: "bot", label: "Assistant bot", Component: ChatBot },
];

export function SpotGalleryIT2({ className }: P) {
  return (
    <div className={`hx-spots hx-gallery ${className ?? ""}`}>
      {SPOT_LIBRARY_IT_2.map(({ id, label, Component }) => (
        <figure key={id} className="hx-fig"><Component /><figcaption>{label}</figcaption></figure>
      ))}
    </div>
  );
}
