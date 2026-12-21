import type { ComponentType } from "react";
import { D, dl, Sparks, Spot } from "./Spots";
import { L } from "./SpotLibrary";
import "./hrms-motion.css";

type P = { className?: string };
const WHITE_PEN = { stroke: "#fff", strokeWidth: 2.4 } as const;
const GREY = { stroke: "#94a3b8" } as const;
const SHIELD = "M0-16l14 5v11c0 9-7 15-14 19-7-4-14-10-14-19v-11z";
const Txt = ({ x, y, t, s = 9, c = "#64748b" }: { x: number; y: number; t: string; s?: number; c?: string }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={800} fontSize={s} fill={c}>{t}</text>
);

/** Professional services: briefcase, client file and secure laptop. */
export const ProfessionalServices = ({ className }: P) => (
  <Spot title="Professional services" className={className}>
    <rect className="hx-fill-white" x={56} y={30} width={60} height={72} rx={4} transform="rotate(8 86 66)" /><rect {...D} x={56} y={30} width={60} height={72} rx={4} transform="rotate(8 86 66)" style={dl(2)} />
    <rect className="hx-fill-white" x={44} y={26} width={60} height={72} rx={4} /><rect {...D} x={44} y={26} width={60} height={72} rx={4} style={dl(1)} />
    <rect className="hx-fill-coral" x={52} y={34} width={26} height={8} rx={2} /><L d="M52 52h44M52 62h36M52 72h40" n={2} />
    <rect className="hx-fill-orange" x={18} y={78} width={86} height={50} rx={8} fill="#fbbf24" /><rect {...D} x={18} y={78} width={86} height={50} rx={8} style={dl(3)} />
    <path className="hx-o" d="M44 78v-8a6 6 0 016-6h22a6 6 0 016 6v8M18 100h86" />
    <rect className="hx-fill-blue" x={55} y={94} width={12} height={12} rx={3} /><rect {...D} x={55} y={94} width={12} height={12} rx={3} />
    <g className="hx-pin"><circle className="hx-fill-mint" cx={128} cy={50} r={20} /><circle {...D} cx={128} cy={50} r={20} style={dl(4)} /><rect className="hx-fill-white" x={119} y={49} width={18} height={13} rx={2.5} /><path className="hx-o" d="M123 49v-4a5 5 0 0110 0v4" style={{ stroke: "#fff", strokeWidth: 2.4 }} /></g>
    <Sparks x={134} y={96} />
  </Spot>
);

/** Part-time IT head: desk plaque with a half-day clock. */
export const PartTimeItHead = ({ className }: P) => (
  <Spot title="Part-time IT head" className={className}>
    <circle className="hx-fill-blue-soft" cx={86} cy={64} r={40} />
    <circle className="hx-fill-skin" cx={80} cy={50} r={17} /><circle {...D} cx={80} cy={50} r={17} />
    <path className="hx-fill-hair" d="M63 48a17 17 0 0134 0c-8-2-22-8-26-14-2 7-5 12-8 14z" />
    <path className="hx-fill-blue" d="M44 104q0-34 36-34t36 34z" /><L d="M44 104q0-34 36-34t36 34" n={1} />
    <path className="hx-fill-white" d="M72 72l8 12 8-12z" /><path className="hx-fill-coral" d="M78 76l2-3 2 3-1 10h-2z" />
    <L d="M72 72l8 12 8-12" n={2} />
    <rect className="hx-fill-amber" x={34} y={106} width={92} height={22} rx={4} /><rect {...D} x={34} y={106} width={92} height={22} rx={4} style={dl(2)} />
    <Txt x={80} y={121} t="IT HEAD" s={11} c="#1f2937" />
    <circle className="hx-fill-white" cx={130} cy={42} r={19} /><circle {...D} cx={130} cy={42} r={19} style={dl(3)} />
    <path className="hx-fill-mint" d="M130 42V25a17 17 0 010 34z" opacity={0.9} /><circle {...D} cx={130} cy={42} r={19} style={dl(3)} fill="none" />
    <L d="M130 30v12l-8 6" n={4} />
    <Sparks x={22} y={34} />
  </Spot>
);

/** Startup IT launch pack: laptop, email, key and a ticked box. */
export const StartupLaunchKit = ({ className }: P) => (
  <Spot title="Startup IT launch pack" className={className}>
    <rect className="hx-fill-amber" x={18} y={60} width={78} height={64} rx={5} /><rect {...D} x={18} y={60} width={78} height={64} rx={5} />
    <path className="hx-fill-amber" d="M18 60l-10-14h98l-10 14z" opacity={1} /><L d="M18 60L8 46h98L96 60M57 46v14" n={1} />
    <rect className="hx-fill-dark" x={28} y={22} width={58} height={38} rx={4} transform="translate(0 6)" />
    <rect className="hx-fill-blue" x={32} y={30} width={50} height={28} rx={2} />
    <path className="hx-o" d="M38 50l10-8 8 5 12-12" style={{ stroke: "#fff", strokeWidth: 2 }} />
    <path className="hx-fill-metal" d="M24 66h66l-4 6H28z" opacity={0} />
    <rect className="hx-fill-white" x={102} y={36} width={46} height={32} rx={4} /><rect {...D} x={102} y={36} width={46} height={32} rx={4} style={dl(2)} />
    <path className="hx-fill-blue" d="M102 40l23 17 23-17v-1a4 4 0 00-4-3h-38a4 4 0 00-4 3z" /><L d="M102 38l23 18 23-18" n={2} />
    <g className="hx-swing"><circle className="hx-fill-amber" cx={116} cy={96} r={11} /><circle {...D} cx={116} cy={96} r={11} style={dl(3)} /><circle className="hx-fill-white" cx={116} cy={96} r={3.4} /><L d="M127 96h22M143 96v8M149 96v6" n={3} /></g>
    <circle className="hx-fill-mint hx-badge-pop" cx={136} cy={126} r={13} /><circle {...D} cx={136} cy={126} r={13} style={dl(4)} />
    <path className="hx-o hx-pen" d="M130 126l4 4 8-9" style={WHITE_PEN} />
    <Sparks x={140} y={16} />
  </Spot>
);

/** IT cost estimator: calculator with a rupee display. */
export const CostEstimator = ({ className }: P) => (
  <Spot title="IT cost estimator" className={className}>
    <rect className="hx-fill-blue-soft" x={42} y={22} width={84} height={112} rx={10} />
    <rect className="hx-fill-blue" x={36} y={16} width={84} height={112} rx={10} /><rect {...D} x={36} y={16} width={84} height={112} rx={10} />
    <rect className="hx-fill-white" x={44} y={24} width={68} height={26} rx={4} />
    <text x={108} y={43} textAnchor="end" fontFamily="Arial, sans-serif" fontWeight={800} fontSize={13} fill="#1f2937">₹ 48,500</text>
    {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => (
      <rect key={`${r}${c}`} className={c === 3 ? "hx-fill-coral" : "hx-fill-white"} x={46 + c * 16} y={60 + r * 20} width={12} height={14} rx={3} style={{ stroke: "#1f2937", strokeWidth: 1.4 }} />
    )))}
    <g className="hx-pin"><circle className="hx-fill-amber" cx={132} cy={40} r={14} /><circle {...D} cx={132} cy={40} r={14} style={dl(2)} /><path className="hx-o" d="M126 36h12M126 41h12M128 36c9 0 9 9 0 9l8 7" style={{ strokeWidth: 1.8 }} /></g>
    <Sparks x={20} y={32} />
  </Spot>
);

/** Free 30-minute call: calendar day with a phone and a 30 badge. */
export const FreeCall30 = ({ className }: P) => (
  <Spot title="Free 30-minute call" className={className}>
    <rect className="hx-fill-blue-soft" x={26} y={32} width={88} height={92} rx={6} />
    <rect className="hx-fill-white" x={20} y={26} width={88} height={92} rx={6} /><rect {...D} x={20} y={26} width={88} height={92} rx={6} />
    <rect className="hx-fill-blue" x={20} y={26} width={88} height={20} rx={6} /><path className="hx-fill-blue" d="M20 40h88v6H20z" /><L d="M20 46h88M40 20v14M88 20v14" n={1} />
    <path className="hx-fill-mint" d="M44 68c-2-4 0-6 3-7l6 10-4 3a20 20 0 009 9l3-4 10 6c-1 3-3 5-7 5-14 0-24-12-20-22z" transform="translate(6 2) scale(.92)" /><L d="M52 70c-2-3 0-5 3-6l5 9-3 3a16 16 0 007 7l3-3 8 5c-1 3-3 4-6 4-12 0-21-10-17-19z" n={2} />
    <path className="hx-o hx-dotpulse" d="M82 66q7 7 0 14M90 62q12 11 0 22" style={{ stroke: "#34d399", strokeWidth: 2.2 }} />
    <g className="hx-badge-pop"><circle className="hx-fill-coral" cx={118} cy={104} r={24} /><circle {...D} cx={118} cy={104} r={24} style={dl(3)} /><Txt x={118} y={103} t="30" s={20} c="#fff" /><Txt x={118} y={116} t="MIN" s={9} c="#fff" /></g>
    <Sparks x={134} y={34} />
  </Spot>
);

/** VMware to Proxmox: workload moves between hypervisors, licence cost drops. */
export const VmwareToProxmox = ({ className }: P) => (
  <Spot title="VMware to Proxmox migration" className={className}>
    <path className="hx-fill-metal" d="M16 56l30-14 30 14v36l-30 14-30-14z" fill="#cbd5e1" /><L d="M16 56l30-14 30 14v36l-30 14-30-14zM16 56l30 14 30-14M46 70v36" n={1} />
    <path className="hx-o" d="M22 62l8 4M22 72l8 4" style={{ stroke: "#94a3b8" }} />
    <g className="hx-plug"><L d="M82 74h28M100 66l10 8-10 8" n={2} /></g>
    <path className="hx-fill-blue" d="M84 56l30-14 30 14v36l-30 14-30-14z" transform="translate(16 0)" /><L d="M100 56l30-14 30 14v36l-30 14-30-14zM100 56l30 14 30-14M130 70v36" n={3} />
    <path className="hx-fill-white" d="M120 72l10 5 10-5v8l-10 5-10-5z" opacity={0.9} />
    <rect className="hx-fill-mint hx-badge-pop" x={92} y={112} width={58} height={20} rx={10} /><rect {...D} x={92} y={112} width={58} height={20} rx={10} style={dl(4)} />
    <path className="hx-o" d="M104 122h8M108 118v8" style={{ opacity: 0 }} />
    <text x={121} y={126} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={800} fontSize={10} fill="#fff">₹ saved</text>
    <circle className="hx-fill-amber" cx={26} cy={30} r={11} /><circle {...D} cx={26} cy={30} r={11} style={dl(2)} /><path className="hx-o" d="M20 25l12 10M32 25L20 35" style={{ stroke: "#f08a77", strokeWidth: 2 }} />
    <Sparks x={134} y={24} />
  </Spot>
);

/** Dual ISP WAN failover: router with two lines, one down, one live. */
export const DualIsp = ({ className }: P) => (
  <Spot title="Dual ISP failover" className={className}>
    <rect className="hx-fill-blue" x={46} y={92} width={68} height={26} rx={6} /><rect {...D} x={46} y={92} width={68} height={26} rx={6} />
    {[0, 1, 2, 3].map((i) => <circle key={i} className={i < 2 ? "hx-fill-mint" : "hx-fill-white"} cx={58 + i * 10} cy={105} r={2.6} />)}
    <L d="M60 92V80M100 92V80" n={0} />
    <path className="hx-o" d="M60 80V56" style={{ stroke: "#94a3b8", strokeDasharray: "4 4", strokeWidth: 2.4 }} /><path className="hx-o hx-dotpulse" d="M100 80V56" style={{ stroke: "#34d399", strokeWidth: 3 }} />
    <circle className="hx-fill-white" cx={60} cy={34} r={20} /><circle {...D} cx={60} cy={34} r={20} style={{ strokeDasharray: "4 3" }} />
    <path className="hx-o" d="M50 34a14 14 0 0120 0M54 40a8 8 0 0112 0" style={GREY} /><circle className="hx-fill-coral" cx={72} cy={22} r={8} /><path className="hx-o" d="M69 19l6 6M75 19l-6 6" style={{ stroke: "#fff", strokeWidth: 2 }} />
    <circle className="hx-fill-white" cx={100} cy={34} r={20} /><circle {...D} cx={100} cy={34} r={20} style={dl(2)} />
    <path className="hx-o" d="M90 34a14 14 0 0120 0M94 40a8 8 0 0112 0" style={{ stroke: "#3b82f6", strokeWidth: 2 }} /><circle className="hx-fill-blue" cx={100} cy={44} r={2.4} /><circle className="hx-fill-mint" cx={112} cy={22} r={8} /><path className="hx-o hx-pen" d="M108 22l3 3 5-6" style={{ stroke: "#fff", strokeWidth: 2 }} />
    <L d="M80 118v8M80 126h46M126 126v-18" n={3} />
    <rect className="hx-fill-white" x={118} y={78} width={28} height={30} rx={3} /><rect {...D} x={118} y={78} width={28} height={30} rx={3} style={dl(3)} /><rect className="hx-fill-blue-soft" x={122} y={82} width={20} height={12} rx={1} />
    <Sparks x={26} y={76} />
  </Spot>
);

/** Self-hosted files (Nextcloud-style): own server, folder and lock. */
export const SelfHostedFiles = ({ className }: P) => (
  <Spot title="Self-hosted file sharing" className={className}>
    <path className="hx-fill-blue-soft" d="M30 66a18 18 0 013-34 26 26 0 0148-6 22 22 0 0110 40z" transform="translate(5 5)" />
    <path className="hx-fill-white" d="M30 66a18 18 0 013-34 26 26 0 0148-6 22 22 0 0110 40z" /><L d="M30 66a18 18 0 013-34 26 26 0 0148-6 22 22 0 0110 40z" />
    <path className="hx-fill-amber" d="M52 38h14l6 6h22v24H52z" /><L d="M52 38h14l6 6h22v24H52z" n={1} />
    <rect className="hx-fill-white" x={44} y={92} width={72} height={34} rx={5} /><rect {...D} x={44} y={92} width={72} height={34} rx={5} style={dl(2)} />
    <rect className="hx-fill-blue" x={44} y={92} width={72} height={16} rx={5} opacity={0} />
    <path className="hx-o" d="M56 102h30M56 114h22" style={GREY} /><circle className="hx-fill-mint hx-dotpulse" cx={102} cy={102} r={3} /><circle className="hx-fill-amber" cx={102} cy={114} r={3} />
    <L d="M80 68v24" n={3} />
    <g className="hx-badge-pop"><circle className="hx-fill-coral" cx={132} cy={38} r={16} /><circle {...D} cx={132} cy={38} r={16} style={dl(4)} /><rect className="hx-fill-white" x={124} y={37} width={16} height={12} rx={2} /><path className="hx-o" d="M128 37v-4a4 4 0 018 0v4" style={{ stroke: "#fff", strokeWidth: 2.4 }} /></g>
    <Sparks x={22} y={104} />
  </Spot>
);

/** Email migration: mailbox contents moving from Gmail-style to Microsoft-style inbox. */
export const EmailMigration = ({ className }: P) => (
  <Spot title="Email migration" className={className}>
    <rect className="hx-fill-white" x={12} y={44} width={56} height={62} rx={5} /><rect {...D} x={12} y={44} width={56} height={62} rx={5} />
    <path className="hx-fill-coral" d="M12 49l28 20 28-20v-1a5 5 0 00-5-4H17a5 5 0 00-5 4z" /><L d="M12 48l28 21 28-21" n={1} />
    <L d="M22 86h36M22 96h24" n={2} />
    <rect className="hx-fill-white" x={92} y={44} width={56} height={62} rx={5} /><rect {...D} x={92} y={44} width={56} height={62} rx={5} style={dl(2)} />
    <path className="hx-fill-blue" d="M92 49l28 20 28-20v-1a5 5 0 00-5-4H97a5 5 0 00-5 4z" /><L d="M92 48l28 21 28-21" n={3} />
    <L d="M102 86h36M102 96h24" n={2} />
    {[0, 1, 2].map((i) => (
      <g key={i} className="hx-fall" style={dl(i * 3)}><rect className="hx-fill-amber" x={72 + i * 0} y={52 + i * 14} width={16} height={10} rx={2} /><rect {...D} x={72} y={52 + i * 14} width={16} height={10} rx={2} style={dl(i)} /><path className="hx-o" d={`M72 ${53 + i * 14}l8 5 8-5`} style={{ strokeWidth: 1.2 }} /></g>
    ))}
    <g className="hx-plug"><L d="M70 30h20M82 24l8 6-8 6" n={4} /></g>
    <circle className="hx-fill-mint hx-badge-pop" cx={120} cy={22} r={13} /><circle {...D} cx={120} cy={22} r={13} style={dl(3)} />
    <path className="hx-o hx-pen" d="M114 22l4 4 8-9" style={WHITE_PEN} />
    <Sparks x={30} y={122} />
  </Spot>
);

/** Restore test: backup disk, play arrow and a recovery stopwatch. */
export const RestoreTest = ({ className }: P) => (
  <Spot title="Restore test" className={className}>
    <path className="hx-fill-blue-soft" d="M18 52h80v54a40 10 0 01-80 0z" transform="translate(5 5)" />
    <path className="hx-fill-blue" d="M18 48v58a40 10 0 0080 0V48z" /><L d="M18 48v58a40 10 0 0080 0V48" />
    <ellipse className="hx-fill-white" cx={58} cy={48} rx={40} ry={10} /><ellipse {...D} cx={58} cy={48} rx={40} ry={10} style={dl(1)} />
    <path className="hx-o" d="M18 76a40 10 0 0080 0" style={{ stroke: "#fff", opacity: 0.6 }} />
    <path className="hx-fill-mint" d="M48 64l22 12-22 12z" /><L d="M48 64l22 12-22 12z" n={2} />
    <path className="hx-o hx-arrow" d="M100 70q22-4 20-26M112 42l8 4 2-10" style={{ stroke: "#3b82f6", strokeWidth: 2.8 }} />
    <circle className="hx-fill-white" cx={122} cy={100} r={24} /><circle {...D} cx={122} cy={100} r={24} style={dl(3)} />
    <L d="M116 72h12M122 72v4" n={3} />
    <path className="hx-fill-amber" d="M122 100V80a20 20 0 0117 10z" /><L d="M122 100V80M122 100l14 10" n={4} />
    <circle className="hx-fill-coral" cx={122} cy={100} r={3} />
    <circle className="hx-fill-mint hx-badge-pop" cx={140} cy={58} r={11} /><circle {...D} cx={140} cy={58} r={11} style={dl(4)} />
    <path className="hx-o hx-pen" d="M134 58l4 4 7-8" style={{ stroke: "#fff", strokeWidth: 2.2 }} />
    <Sparks x={24} y={26} />
  </Spot>
);

/** Incident reporting window: six-hour clock, document and shield. */
export const IncidentReport6h = ({ className }: P) => (
  <Spot title="Incident reporting" className={className}>
    <circle className="hx-fill-blue-soft" cx={84} cy={76} r={44} />
    <circle className="hx-fill-white" cx={78} cy={70} r={44} /><circle {...D} cx={78} cy={70} r={44} />
    <path className="hx-fill-coral" d="M78 70V26a44 44 0 0144 44z" opacity={0.9} /><circle {...D} cx={78} cy={70} r={44} fill="none" />
    <L d="M78 70V34M78 70h30M78 30v6M78 104v6M38 70h6" n={1} />
    <circle className="hx-fill-dark" cx={78} cy={70} r={4} />
    <Txt x={98} y={50} t="6h" s={13} c="#fff" />
    <rect className="hx-fill-white" x={104} y={84} width={44} height={50} rx={4} /><rect {...D} x={104} y={84} width={44} height={50} rx={4} style={dl(2)} />
    <rect className="hx-fill-coral" x={110} y={90} width={20} height={7} rx={2} /><L d="M110 106h32M110 114h24M110 122h28" n={3} />
    <path className="hx-fill-mint hx-badge-pop" transform="translate(38 118) scale(1.1)" d={SHIELD} opacity={0} />
    <circle className="hx-fill-amber hx-badge-pop" cx={30} cy={116} r={14} /><circle {...D} cx={30} cy={116} r={14} style={dl(3)} />
    <path className="hx-o" d="M30 108v9M30 123v.1" style={{ strokeWidth: 3 }} />
    <Sparks x={20} y={36} />
  </Spot>
);

/** Written scope: in-scope and not-included columns. */
export const ScopeExclusions = ({ className }: P) => (
  <Spot title="Written scope and exclusions" className={className}>
    <rect className="hx-fill-blue-soft" x={20} y={20} width={124} height={108} rx={6} />
    <rect className="hx-fill-white" x={14} y={14} width={124} height={108} rx={6} /><rect {...D} x={14} y={14} width={124} height={108} rx={6} />
    <L d="M76 22v92" n={0} />
    <rect className="hx-fill-mint" x={22} y={22} width={46} height={14} rx={4} /><Txt x={45} y={32.5} t="INCLUDED" s={7.5} c="#fff" />
    <rect className="hx-fill-coral" x={84} y={22} width={46} height={14} rx={4} /><Txt x={107} y={32.5} t="NOT INCL." s={7.5} c="#fff" />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <circle className="hx-fill-mint" cx={30} cy={52 + i * 20} r={6} /><path className="hx-o" d={`M27 ${52 + i * 20}l2.2 2.2 4-5`} style={{ stroke: "#fff", strokeWidth: 1.8 }} /><path className="hx-o" d={`M40 ${52 + i * 20}h22`} style={GREY} />
        <circle className="hx-fill-coral" cx={92} cy={52 + i * 20} r={6} /><path className="hx-o" d={`M89.5 ${49.5 + i * 20}l5 5M94.5 ${49.5 + i * 20}l-5 5`} style={{ stroke: "#fff", strokeWidth: 1.8 }} /><path className="hx-o" d={`M102 ${52 + i * 20}h20`} style={GREY} />
      </g>
    ))}
    <path className="hx-o hx-pen" d="M24 108q6-10 10 0t8-4 10 3" style={{ stroke: "#3b82f6", strokeWidth: 2 }} />
    <g className="hx-swing"><path className="hx-fill-amber" d="M124 96l12 12-26 22-12 2 2-12z" transform="translate(6 -2)" /><L d="M130 94l12 12-26 22-12 2 2-12z" n={3} /></g>
    <Sparks x={144} y={28} />
  </Spot>
);

/** Business-hours support: clock window with a headset. */
export const BusinessHoursSupport = ({ className }: P) => (
  <Spot title="Business-hours support" className={className}>
    <circle className="hx-fill-blue-soft" cx={84} cy={78} r={42} />
    <path className="hx-o" d="M36 82a44 44 0 0188 0" style={{ stroke: "#3b82f6", strokeWidth: 8 }} /><path className="hx-o" d="M36 82a44 44 0 0188 0" />
    <rect className="hx-fill-blue" x={28} y={70} width={16} height={32} rx={8} /><rect {...D} x={28} y={70} width={16} height={32} rx={8} style={dl(1)} />
    <rect className="hx-fill-blue" x={116} y={70} width={16} height={32} rx={8} /><rect {...D} x={116} y={70} width={16} height={32} rx={8} style={dl(1)} />
    <path className="hx-o" d="M124 100q0 16-30 20" style={{ strokeWidth: 3 }} /><rect className="hx-fill-amber" x={80} y={114} width={20} height={10} rx={5} /><rect {...D} x={80} y={114} width={20} height={10} rx={5} style={dl(2)} />
    <circle className="hx-fill-white" cx={80} cy={80} r={28} /><circle {...D} cx={80} cy={80} r={28} style={dl(3)} />
    <path className="hx-fill-mint" d="M80 80V52a28 28 0 0124 10z" opacity={0.9} /><L d="M80 80V56M80 80l16 8" n={4} />
    <circle className="hx-fill-coral" cx={80} cy={80} r={3.4} />
    <rect className="hx-fill-white" x={32} y={20} width={96} height={20} rx={10} /><rect {...D} x={32} y={20} width={96} height={20} rx={10} style={dl(2)} />
    <Txt x={80} y={34} t="Mon-Sat 10-7" s={10} c="#1f2937" />
    <Sparks x={140} y={40} />
  </Spot>
);

export const SPOT_LIBRARY_JWITHKP_2: { id: string; label: string; Component: ComponentType<P> }[] = [
  { id: "professional", label: "Professional services", Component: ProfessionalServices },
  { id: "it-head", label: "Part-time IT head", Component: PartTimeItHead },
  { id: "launch-kit", label: "Startup launch pack", Component: StartupLaunchKit },
  { id: "cost-estimator", label: "IT cost estimator", Component: CostEstimator },
  { id: "free-call", label: "Free 30-min call", Component: FreeCall30 },
  { id: "vmware-proxmox", label: "VMware → Proxmox", Component: VmwareToProxmox },
  { id: "dual-isp", label: "Dual-ISP failover", Component: DualIsp },
  { id: "self-hosted", label: "Self-hosted files", Component: SelfHostedFiles },
  { id: "email-migration", label: "Email migration", Component: EmailMigration },
  { id: "restore-test", label: "Restore test", Component: RestoreTest },
  { id: "incident-6h", label: "Incident reporting", Component: IncidentReport6h },
  { id: "scope", label: "Scope & exclusions", Component: ScopeExclusions },
  { id: "business-hours", label: "Business-hours support", Component: BusinessHoursSupport },
];

export function SpotGalleryJwithkp2({ className }: P) {
  return (
    <div className={`hx-spots hx-gallery ${className ?? ""}`}>
      {SPOT_LIBRARY_JWITHKP_2.map(({ id, label, Component }) => (
        <figure key={id} className="hx-fig"><Component /><figcaption>{label}</figcaption></figure>
      ))}
    </div>
  );
}
