import type { ComponentType } from "react";
import { D, dl, Sparks, Spot } from "./Spots";
import { L } from "./SpotLibrary";
import "./hrms-motion.css";

type P = { className?: string };
const WHITE_PEN = { stroke: "#fff", strokeWidth: 2.4 } as const;
const GREY = { stroke: "#94a3b8" } as const;
const SHIELD = "M0-16l14 5v11c0 9-7 15-14 19-7-4-14-10-14-19v-11z";

/** Hypervisor host running three virtual machines. */
export const VirtualMachines = ({ className }: P) => (
  <Spot title="Virtual machines" className={className}>
    <rect className="hx-fill-blue-soft" x={18} y={96} width={130} height={30} rx={5} />
    <rect className="hx-fill-blue" x={12} y={90} width={130} height={30} rx={5} /><rect {...D} x={12} y={90} width={130} height={30} rx={5} />
    <circle className="hx-fill-mint hx-dotpulse" cx={26} cy={105} r={3} /><circle className="hx-fill-amber" cx={38} cy={105} r={3} />
    <path className="hx-o" d="M60 105h70" style={{ stroke: "#fff", strokeWidth: 2.2 }} />
    {[[14, "hx-fill-coral"], [58, "hx-fill-amber"], [102, "hx-fill-mint"]].map(([x, c], i) => (
      <g key={i}>
        <rect className="hx-fill-white" x={x as number} y={34} width={38} height={46} rx={4} /><rect {...D} x={x as number} y={34} width={38} height={46} rx={4} style={dl(i + 1)} />
        <rect className={c as string} x={x as number} y={34} width={38} height={10} rx={4} /><path className={c as string} d={`M${x} 40h38v4H${x}z`} />
        <L d={`M${(x as number) + 6} 54h18M${(x as number) + 6} 62h26M${(x as number) + 6} 70h12`} n={i + 2} />
      </g>
    ))}
    <L d="M33 80v10M77 80v10M121 80v10" n={4} />
    <Sparks x={134} y={20} />
  </Spot>
);

/** 3-2-1 backup: three copies, two media, one off-site. */
export const Backup321 = ({ className }: P) => (
  <Spot title="3-2-1 backup" className={className}>
    {[[16, "hx-fill-blue", "3"], [60, "hx-fill-amber", "2"], [104, "hx-fill-mint", "1"]].map(([x, c, t], i) => (
      <g key={i}>
        <rect className={c as string} x={x as number} y={64} width={40} height={40} rx={6} /><rect {...D} x={x as number} y={64} width={40} height={40} rx={6} style={dl(i)} />
        <text x={(x as number) + 20} y={92} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={800} fontSize={26} fill="#fff" stroke="#1f2937" strokeWidth={1}>{t}</text>
      </g>
    ))}
    <text x={36} y={122} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={700} fontSize={9} fill="#64748b">copies</text>
    <text x={80} y={122} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={700} fontSize={9} fill="#64748b">media</text>
    <text x={124} y={122} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={700} fontSize={9} fill="#64748b">off-site</text>
    <path className="hx-fill-white" d="M104 22a14 14 0 0112-8 18 18 0 0134 6 12 12 0 01-2 24h-44a12 12 0 010-22z" transform="translate(-8 4) scale(.9)" />
    <path className="hx-o" d="M112 40a12 12 0 010-22 14 14 0 0112-8 18 18 0 0134 6" style={{ opacity: 0 }} />
    <path className="hx-fill-white" d="M96 40a10 10 0 012-20 14 14 0 0126-2 12 12 0 012 22z" /><L d="M96 40a10 10 0 012-20 14 14 0 0126-2 12 12 0 012 22z" n={3} />
    <L d="M124 64v-8" n={4} />
    <L d="M36 64q0-30 50-26" n={4} />
    <Sparks x={30} y={26} />
  </Spot>
);

/** Smart alerts: a bell behind a filter so only real problems get through. */
export const SmartAlerts = ({ className }: P) => (
  <Spot title="Smart alerts" className={className}>
    {[[18, 20], [40, 12], [62, 22], [84, 14], [106, 24]].map(([x, y], i) => (
      <circle key={i} className={i === 2 ? "hx-fill-coral hx-dotpulse" : "hx-fill-blue-soft"} cx={x} cy={y} r={7} style={i === 2 ? undefined : { stroke: "#cbd5e1", strokeWidth: 1.2 }} />
    ))}
    <path className="hx-fill-blue" d="M20 44h120l-44 38v26l-32 14V82z" /><L d="M20 44h120l-44 38v26l-32 14V82z" />
    <path className="hx-o" d="M62 44l28 26M98 44L72 70" style={{ stroke: "#fff", strokeWidth: 1.4, opacity: 0.5 }} />
    <g className="hx-ring">
      <path className="hx-fill-amber" d="M116 112a14 14 0 00-28 0c0 12-6 14-6 18h40c0-4-6-6-6-18z" transform="translate(10 -2)" /><L d="M126 108a12 12 0 00-24 0c0 10-5 12-5 16h34c0-4-5-6-5-16z" n={3} />
      <circle className="hx-fill-coral" cx={114} cy={128} r={4} />
    </g>
    <circle className="hx-fill-mint hx-badge-pop" cx={28} cy={112} r={14} /><circle {...D} cx={28} cy={112} r={14} style={dl(2)} />
    <path className="hx-o hx-pen" d="M22 112l4 4 8-9" style={WHITE_PEN} />
    <Sparks x={140} y={60} />
  </Spot>
);

/** Patch management: shield with a rotating update arrow and a maintenance window. */
export const PatchManagement = ({ className }: P) => (
  <Spot title="Patch management" className={className}>
    <path className="hx-fill-blue-soft" transform="translate(84 80) scale(2.1)" d={SHIELD} />
    <path className="hx-fill-blue" transform="translate(80 76) scale(2.1)" d={SHIELD} /><path className="hx-o" transform="translate(80 76) scale(2.1)" d={SHIELD} vectorEffect="non-scaling-stroke" />
    <g className="hx-spin" style={{ transformOrigin: "80px 76px" }}>
      <path className="hx-o" d="M80 60a16 16 0 1 1-15 11" style={{ stroke: "#fff", strokeWidth: 3 }} />
      <path className="hx-fill-white" d="M58 68l8 8 4-12z" />
    </g>
    <rect className="hx-fill-white" x={104} y={96} width={44} height={32} rx={4} /><rect {...D} x={104} y={96} width={44} height={32} rx={4} style={dl(2)} />
    <rect className="hx-fill-coral" x={104} y={96} width={44} height={9} rx={4} /><path className="hx-fill-coral" d="M104 101h44v4h-44z" />
    <L d="M112 114h12M130 114h10M112 121h18" n={3} />
    <circle className="hx-fill-amber" cx={26} cy={110} r={11} /><circle {...D} cx={26} cy={110} r={11} style={dl(3)} />
    <path className="hx-o" d="M26 104v7l4 3" />
    <Sparks x={134} y={28} />
  </Spot>
);

/** Endpoint protection: laptop with a shield badge. */
export const EndpointProtection = ({ className }: P) => (
  <Spot title="Endpoint protection" className={className}>
    <path className="hx-fill-blue-soft" d="M30 36h92a4 4 0 014 4v62H26V40a4 4 0 014-4z" transform="translate(5 5)" />
    <rect className="hx-fill-dark" x={26} y={30} width={100} height={68} rx={5} /><rect {...D} x={26} y={30} width={100} height={68} rx={5} />
    <rect className="hx-fill-blue" x={32} y={36} width={88} height={56} rx={2} />
    <path className="hx-o hx-dotpulse" d="M40 80l14-12 12 6 16-18 10 8" style={{ stroke: "#fff", strokeWidth: 2 }} />
    <path className="hx-fill-metal" d="M12 98h128l-8 14H20z" fill="#cbd5e1" /><L d="M12 98h128l-8 14H20z" n={1} />
    <path className="hx-fill-mint" transform="translate(120 100) scale(1.5)" d={SHIELD} /><path className="hx-o" transform="translate(120 100) scale(1.5)" d={SHIELD} vectorEffect="non-scaling-stroke" />
    <path className="hx-o hx-pen" d="M111 100l7 7 13-14" style={WHITE_PEN} />
    <circle className="hx-fill-coral" cx={34} cy={24} r={9} /><path className="hx-o" d="M30 24h8M34 20v8" style={{ stroke: "#fff", strokeWidth: 2, transform: "rotate(45deg)", transformOrigin: "34px 24px" }} />
    <Sparks x={134} y={36} />
  </Spot>
);

/** Email security: envelope with a hook blocked by a shield. */
export const EmailSecurity = ({ className }: P) => (
  <Spot title="Email security" className={className}>
    <rect className="hx-fill-blue-soft" x={20} y={50} width={86} height={62} rx={5} />
    <rect className="hx-fill-white" x={14} y={44} width={86} height={62} rx={5} /><rect {...D} x={14} y={44} width={86} height={62} rx={5} />
    <path className="hx-fill-blue" d="M14 49l43 32 43-32v-1a5 5 0 00-5-5H19a5 5 0 00-5 5z" /><L d="M14 46l43 33 43-33" n={1} />
    <L d="M24 96h26" n={2} />
    <g className="hx-swing">
      <L d="M130 14v32a10 10 0 01-20 0" n={3} />
      <path className="hx-o" d="M108 38l4 8 6-6" />
      <path className="hx-fill-coral" d="M122 54c-4-8 6-14 10-8" opacity={0} />
    </g>
    <path className="hx-fill-mint" transform="translate(112 96) scale(1.7)" d={SHIELD} /><path className="hx-o" transform="translate(112 96) scale(1.7)" d={SHIELD} vectorEffect="non-scaling-stroke" />
    <path className="hx-o hx-pen" d="M102 96l7 7 13-14" style={WHITE_PEN} />
    <circle className="hx-fill-coral" cx={34} cy={30} r={11} /><circle {...D} cx={34} cy={30} r={11} style={dl(3)} />
    <path className="hx-o" d="M30 26l8 8M38 26l-8 8" style={WHITE_PEN} />
    <Sparks x={138} y={70} />
  </Spot>
);

/** Active Directory: domain root with users and groups. */
export const ActiveDirectory = ({ className }: P) => (
  <Spot title="Active Directory" className={className}>
    <L d="M80 40v14M32 54h96M32 54v16M80 54v16M128 54v16M32 98v14M128 98v14" n={0} />
    <rect className="hx-fill-blue" x={50} y={12} width={60} height={28} rx={6} /><rect {...D} x={50} y={12} width={60} height={28} rx={6} style={dl(1)} />
    <circle className="hx-fill-white" cx={64} cy={26} r={6} /><path className="hx-o" d="M76 22h26M76 30h18" style={{ stroke: "#fff", strokeWidth: 2.2 }} />
    {[[32, "hx-fill-amber"], [80, "hx-fill-coral"], [128, "hx-fill-mint"]].map(([x, c], i) => (
      <g key={i}>
        <rect className={c as string} x={(x as number) - 22} y={70} width={44} height={28} rx={5} /><rect {...D} x={(x as number) - 22} y={70} width={44} height={28} rx={5} style={dl(i + 1)} />
        <circle className="hx-fill-white" cx={(x as number) - 8} cy={84} r={5} /><circle className="hx-fill-white" cx={x as number} cy={84} r={5} /><circle className="hx-fill-white" cx={(x as number) + 8} cy={84} r={5} />
      </g>
    ))}
    {[32, 128].map((x, i) => (
      <g key={x}>
        <circle className="hx-fill-skin" cx={x} cy={118} r={7} /><circle {...D} cx={x} cy={118} r={7} style={dl(i)} />
        <path className="hx-fill-blue" d={`M${x - 11} 138q0-12 11-12t11 12z`} /><L d={`M${x - 11} 138q0-12 11-12t11 12`} n={2} />
      </g>
    ))}
    <rect className="hx-fill-white" x={64} y={108} width={32} height={22} rx={3} /><rect {...D} x={64} y={108} width={32} height={22} rx={3} style={dl(3)} />
    <circle className="hx-fill-amber" cx={74} cy={119} r={4} /><L d="M78 119h12M86 119v5" n={3} />
    <Sparks x={140} y={20} />
  </Spot>
);

/** Migration cutover: old server hands over to a new one on a planned date. */
export const MigrationCutover = ({ className }: P) => (
  <Spot title="Migration cutover" className={className}>
    <rect className="hx-fill-white" x={12} y={44} width={44} height={70} rx={4} /><rect {...D} x={12} y={44} width={44} height={70} rx={4} />
    {[0, 1, 2].map((i) => <rect key={i} className="hx-fill-blue-soft" x={18} y={52 + i * 20} width={32} height={14} rx={2} style={{ stroke: "#cbd5e1" }} />)}
    <path className="hx-o" d="M12 44l44 70M56 44L12 114" style={{ stroke: "#f08a77", strokeWidth: 2, opacity: 0.0 }} />
    <g className="hx-plug">
      <path className="hx-o" d="M62 79h38M90 69l12 10-12 10" style={{ stroke: "#3b82f6", strokeWidth: 3.4 }} />
    </g>
    <rect className="hx-fill-blue" x={108} y={44} width={44} height={70} rx={4} /><rect {...D} x={108} y={44} width={44} height={70} rx={4} style={dl(2)} />
    {[0, 1, 2].map((i) => (
      <g key={i}><rect className="hx-fill-white" x={114} y={52 + i * 20} width={32} height={14} rx={2} /><circle className="hx-fill-mint hx-dotpulse" style={dl(i)} cx={121} cy={59 + i * 20} r={2.4} /></g>
    ))}
    <rect className="hx-fill-white" x={50} y={14} width={52} height={22} rx={5} /><rect {...D} x={50} y={14} width={52} height={22} rx={5} style={dl(3)} />
    <path className="hx-o" d="M58 24h12M58 29h8" style={GREY} /><circle className="hx-fill-coral" cx={90} cy={25} r={7} />
    <path className="hx-o" d="M90 21v5l3 2" style={{ stroke: "#fff", strokeWidth: 1.6 }} />
    <circle className="hx-fill-mint hx-badge-pop" cx={130} cy={126} r={12} /><circle {...D} cx={130} cy={126} r={12} style={dl(4)} />
    <path className="hx-o hx-pen" d="M124 126l4 4 8-9" style={WHITE_PEN} />
    <L d="M18 126h60" n={5} />
    <Sparks x={26} y={26} />
  </Spot>
);

/** Cloud right-sizing: oversized instance shrinking, spend going down. */
export const CloudRightSizing = ({ className }: P) => (
  <Spot title="Cloud right-sizing" className={className}>
    <path className="hx-fill-blue-soft" d="M44 76a22 22 0 013-43 30 30 0 0158-8 26 26 0 0112 51z" transform="translate(5 5)" />
    <path className="hx-fill-white" d="M44 76a22 22 0 013-43 30 30 0 0158-8 26 26 0 0112 51z" /><L d="M44 76a22 22 0 013-43 30 30 0 0158-8 26 26 0 0112 51z" />
    <rect className="hx-fill-blue-soft" x={34} y={92} width={42} height={30} rx={3} style={{ stroke: "#3b82f6", strokeDasharray: "4 3", strokeWidth: 1.4 }} />
    <rect className="hx-fill-blue" x={46} y={100} width={26} height={22} rx={3} /><rect {...D} x={46} y={100} width={26} height={22} rx={3} style={dl(2)} />
    <path className="hx-o hx-arrow" d="M32 96l8 8M32 96h8M32 96v8" style={{ stroke: "#f08a77", strokeWidth: 2.4 }} />
    <path className="hx-fill-mint" d="M96 90h40v34H96z" opacity={0} />
    <rect className="hx-fill-mint hx-badge-pop" x={92} y={92} width={52} height={32} rx={8} /><rect {...D} x={92} y={92} width={52} height={32} rx={8} style={dl(3)} />
    <text x={108} y={114} fontFamily="Arial, sans-serif" fontWeight={800} fontSize={16} fill="#fff">₹</text>
    <path className="hx-o hx-pen" d="M122 100v14M116 108l6 7 6-7" style={WHITE_PEN} />
    <Sparks x={134} y={46} />
  </Spot>
);

/** CCTV / IoT segment: camera wired into the network. */
export const CctvIot = ({ className }: P) => (
  <Spot title="CCTV and IoT" className={className}>
    <L d="M20 24h54M20 24v40" n={0} />
    <g className="hx-swing">
      <path className="hx-fill-white" d="M30 58l56-20 10 26-56 20z" /><L d="M30 58l56-20 10 26-56 20z" n={1} />
      <circle className="hx-fill-dark" cx={91} cy={52} r={10} transform="rotate(-20 91 52)" /><circle className="hx-fill-blue" cx={91} cy={52} r={5} />
      <circle className="hx-fill-coral hx-dotpulse" cx={42} cy={58} r={3} />
    </g>
    <path className="hx-o hx-dotpulse" d="M112 30q14 10 12 28M120 24q22 16 18 42" style={{ stroke: "#3b82f6", strokeWidth: 2.2 }} />
    <L d="M70 86v14M20 114h120M70 100h70M20 100h50" n={2} />
    <rect className="hx-fill-blue" x={52} y={96} width={36} height={14} rx={3} /><rect {...D} x={52} y={96} width={36} height={14} rx={3} style={dl(2)} />
    {[58, 66, 74, 82].map((x) => <rect key={x} className="hx-fill-white" x={x - 2} y={100} width={4} height={6} rx={1} />)}
    {[[110, "hx-fill-amber"], [132, "hx-fill-mint"]].map(([x, c], i) => (
      <g key={i}><rect className={c as string} x={(x as number) - 9} y={112} width={18} height={18} rx={4} /><rect {...D} x={(x as number) - 9} y={112} width={18} height={18} rx={4} style={dl(i + 3)} /></g>
    ))}
    <Sparks x={140} y={84} />
  </Spot>
);

/** Runbook: book with a terminal prompt and checklist. */
export const RunbookDocs = ({ className }: P) => (
  <Spot title="Runbook" className={className}>
    <rect className="hx-fill-blue-soft" x={28} y={20} width={86} height={110} rx={6} />
    <rect className="hx-fill-blue" x={22} y={14} width={86} height={110} rx={6} /><rect {...D} x={22} y={14} width={86} height={110} rx={6} />
    <L d="M32 14v110" n={0} />
    <rect className="hx-fill-white" x={40} y={22} width={60} height={94} rx={3} />
    <rect className="hx-fill-dark" x={46} y={28} width={48} height={26} rx={3} />
    <path className="hx-o" d="M52 36l6 5-6 5M62 46h12" style={{ stroke: "#34d399", strokeWidth: 2 }} />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect {...D} x={46} y={64 + i * 16} width={9} height={9} rx={2} style={dl(i)} />
        <path className="hx-o hx-pen" d={`M48 ${68.5 + i * 16}l2 2 4-5`} style={{ stroke: "#34d399" }} />
        <path className="hx-o" d={`M60 ${68.5 + i * 16}h28`} style={GREY} />
      </g>
    ))}
    <rect className="hx-fill-coral" x={22} y={50} width={14} height={30} rx={2} /><L d="M22 50h14v30H22" n={2} />
    <g className="hx-badge-pop">
      <path className="hx-fill-amber" d="M118 70a18 18 0 1 0 0 .1z" opacity={0} />
      <circle className="hx-fill-amber" cx={126} cy={100} r={16} /><circle {...D} cx={126} cy={100} r={16} style={dl(3)} />
      <path className="hx-o" d="M126 92v9M126 107v.1" style={{ strokeWidth: 3 }} />
    </g>
    <Sparks x={130} y={36} />
  </Spot>
);

/** Remote support: shared screen with a helper cursor and chat bubble. */
export const RemoteSupport = ({ className }: P) => (
  <Spot title="Remote support" className={className}>
    <rect className="hx-fill-blue-soft" x={20} y={26} width={100} height={72} rx={6} />
    <rect className="hx-fill-dark" x={14} y={20} width={100} height={72} rx={6} /><rect {...D} x={14} y={20} width={100} height={72} rx={6} />
    <rect className="hx-fill-white" x={20} y={26} width={88} height={60} rx={2} />
    <rect className="hx-fill-blue" x={20} y={26} width={88} height={10} rx={2} />
    <L d="M28 48h40M28 58h28" n={1} />
    <rect className="hx-fill-mint" x={72} y={50} width={28} height={14} rx={3} /><L d="M72 50h28v14H72z" n={1} />
    <L d="M64 92v12M46 106h36" n={2} />
    <g className="hx-pin"><path className="hx-fill-amber" d="M82 60l4 24 6-8 8 12 6-4-8-12 10-2z" /><L d="M82 60l4 24 6-8 8 12 6-4-8-12 10-2z" n={3} /></g>
    <path className="hx-fill-coral" d="M110 108h38a6 6 0 016 6v12a6 6 0 01-6 6h-26l-8 8v-8h-4a6 6 0 01-6-6v-12a6 6 0 016-6z" transform="translate(-4 -2) scale(.9)" opacity={0} />
    <path className="hx-fill-white" d="M96 104h46a6 6 0 016 6v14a6 6 0 01-6 6h-30l-8 8v-8h-8a6 6 0 01-6-6v-14a6 6 0 016-6z" /><L d="M96 104h46a6 6 0 016 6v14a6 6 0 01-6 6h-30l-8 8v-8h-8a6 6 0 01-6-6v-14a6 6 0 016-6z" n={4} />
    <circle className="hx-fill-coral" cx={108} cy={117} r={3} /><circle className="hx-fill-amber" cx={120} cy={117} r={3} /><circle className="hx-fill-mint" cx={132} cy={117} r={3} />
    <Sparks x={134} y={30} />
  </Spot>
);

export const SPOT_LIBRARY_ITSVC2: { id: string; label: string; Component: ComponentType<P> }[] = [
  { id: "vm", label: "Virtual machines", Component: VirtualMachines },
  { id: "backup-321", label: "3-2-1 backup", Component: Backup321 },
  { id: "smart-alerts", label: "Smart alerts", Component: SmartAlerts },
  { id: "patching", label: "Patch management", Component: PatchManagement },
  { id: "endpoint", label: "Endpoint protection", Component: EndpointProtection },
  { id: "email-sec", label: "Email security", Component: EmailSecurity },
  { id: "ad", label: "Active Directory", Component: ActiveDirectory },
  { id: "cutover", label: "Migration cutover", Component: MigrationCutover },
  { id: "right-size", label: "Cloud right-sizing", Component: CloudRightSizing },
  { id: "cctv", label: "CCTV & IoT", Component: CctvIot },
  { id: "runbook", label: "Runbook", Component: RunbookDocs },
  { id: "remote", label: "Remote support", Component: RemoteSupport },
];

export function SpotGalleryITSvc2({ className }: P) {
  return (
    <div className={`hx-spots hx-gallery ${className ?? ""}`}>
      {SPOT_LIBRARY_ITSVC2.map(({ id, label, Component }) => (
        <figure key={id} className="hx-fig"><Component /><figcaption>{label}</figcaption></figure>
      ))}
    </div>
  );
}
