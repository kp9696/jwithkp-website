import type { ComponentType } from "react";
import { D, dl, Sparks, Spot } from "./Spots";
import { L } from "./SpotLibrary";
import { Hero, Card, Person, Confetti } from "./HeroLibrary";
import "./hrms-motion.css";

/* jwithkp.com site set. New artwork only where the site needs a picture that
   the library did not have; everything else is a renamed alias at the bottom. */
type P = { className?: string };
const WHITE_PEN = { stroke: "#fff", strokeWidth: 2.4 } as const;
const GREY = { stroke: "#94a3b8" } as const;
const SHIELD = "M0-16l14 5v11c0 9-7 15-14 19-7-4-14-10-14-19v-11z";

/** Website development: browser window with page blocks. */
export const WebsiteBuild = ({ className }: P) => (
  <Spot title="Website development" className={className}>
    <rect className="hx-fill-blue-soft" x={20} y={26} width={128} height={98} rx={6} />
    <rect className="hx-fill-white" x={14} y={20} width={128} height={98} rx={6} /><rect {...D} x={14} y={20} width={128} height={98} rx={6} />
    <path className="hx-fill-blue" d="M14 26a6 6 0 016-6h116a6 6 0 016 6v10H14z" /><L d="M14 36h128" n={1} />
    <circle className="hx-fill-coral" cx={25} cy={28} r={3} /><circle className="hx-fill-amber" cx={35} cy={28} r={3} /><circle className="hx-fill-mint" cx={45} cy={28} r={3} />
    <rect className="hx-fill-white" x={58} y={24} width={72} height={8} rx={4} />
    <rect className="hx-fill-amber" x={22} y={44} width={58} height={34} rx={3} /><L d="M22 44h58v34H22zM28 70l14-14 10 9 8-6 12 11" n={2} />
    <L d="M88 48h46M88 58h36M88 68h42M22 88h112" n={3} />
    <rect className="hx-fill-coral" x={22} y={96} width={34} height={14} rx={7} /><rect {...D} x={22} y={96} width={34} height={14} rx={7} style={dl(2)} />
    <g className="hx-pin"><path className="hx-fill-white" d="M112 82l4 28 7-9 9 13 7-5-9-13 11-2z" /><L d="M112 82l4 28 7-9 9 13 7-5-9-13 11-2z" n={4} /></g>
    <Sparks x={140} y={14} />
  </Spot>
);

/** Online store: storefront with cart and parcel. */
export const EcommerceStore = ({ className }: P) => (
  <Spot title="E-commerce store" className={className}>
    <path className="hx-fill-white" d="M24 62h112v62H24z" /><L d="M24 62h112v62H24z" />
    <path className="hx-fill-coral" d="M18 62l8-28h108l8 28z" /><L d="M18 62l8-28h108l8 28zM18 62a15 12 0 0030 0 15 12 0 0030 0 15 12 0 0030 0 15 12 0 0030 0" n={1} />
    <path className="hx-fill-white" d="M48 62q0 12-15 12T18 62zM78 62q0 12-15 12T48 62z" opacity={0} />
    <rect className="hx-fill-blue" x={36} y={86} width={40} height={38} rx={2} /><L d="M36 86h40v38H36z" n={2} />
    <rect className="hx-fill-white" x={42} y={92} width={28} height={32} rx={1} /><circle className="hx-fill-amber" cx={65} cy={108} r={2} />
    <rect className="hx-fill-amber" x={92} y={84} width={30} height={26} rx={3} /><rect {...D} x={92} y={84} width={30} height={26} rx={3} style={dl(3)} />
    <L d="M92 94h30M107 84v10" n={3} />
    <g className="hx-pin">
      <circle className="hx-fill-mint" cx={130} cy={30} r={16} /><circle {...D} cx={130} cy={30} r={16} style={dl(4)} />
      <path className="hx-o" d="M121 24h4l3 12h10l3-9h-15" style={WHITE_PEN} /><circle className="hx-fill-white" cx={129} cy={40} r={1.8} /><circle className="hx-fill-white" cx={138} cy={40} r={1.8} />
    </g>
    <Sparks x={24} y={18} />
  </Spot>
);

/** File integrity monitoring: a file fingerprint with a change flagged. */
export const FileIntegrity = ({ className }: P) => (
  <Spot title="File integrity monitoring" className={className}>
    <path className="hx-fill-blue-soft" d="M34 20h52l22 22v86H34z" transform="translate(5 5)" />
    <path className="hx-fill-white" d="M34 20h52l22 22v86H34z" /><L d="M34 20h52l22 22v86H34zM86 20v22h22" n={0} />
    <path className="hx-o" d="M52 76a18 18 0 0136 0M58 84a12 12 0 0124 0M64 92a6 6 0 0112 0M70 100v8M58 100v10M82 98v12M46 70a24 24 0 0148 0" style={{ stroke: "#3b82f6", strokeWidth: 2.2 }} />
    <L d="M44 54h32M44 62h22" n={1} />
    <rect className="hx-fill-dark" x={42} y={116} width={52} height={14} rx={3} />
    <text x={68} y={126.5} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={700} fontSize={8} fill="#34d399">a3f9…c21</text>
    <g className="hx-badge-pop">
      <circle className="hx-fill-coral" cx={124} cy={92} r={20} /><circle {...D} cx={124} cy={92} r={20} style={dl(3)} />
      <path className="hx-o" d="M124 82v12M124 101v.1" style={{ ...WHITE_PEN, strokeWidth: 3.4 }} />
    </g>
    <circle className="hx-fill-white" cx={118} cy={46} r={14} fillOpacity={0.9} /><circle {...D} cx={118} cy={46} r={14} style={dl(2)} />
    <path className="hx-o" d="M128 56l10 10" style={{ strokeWidth: 3 }} />
    <Sparks x={22} y={30} />
  </Spot>
);

/** IT assessment: clipboard with six review areas and a magnifier. */
export const AssessmentReview = ({ className }: P) => (
  <Spot title="IT assessment" className={className}>
    <rect className="hx-fill-blue-soft" x={26} y={22} width={84} height={106} rx={6} />
    <rect className="hx-fill-white" x={20} y={16} width={84} height={106} rx={6} /><rect {...D} x={20} y={16} width={84} height={106} rx={6} />
    <rect className="hx-fill-blue" x={46} y={10} width={32} height={14} rx={4} /><rect {...D} x={46} y={10} width={32} height={14} rx={4} style={dl(1)} />
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const x = 30 + (i % 2) * 38, y = 34 + Math.floor(i / 2) * 28, ok = i !== 3;
      return (
        <g key={i}>
          <rect className={ok ? "hx-fill-mint" : "hx-fill-amber"} x={x} y={y} width={32} height={22} rx={4} /><rect {...D} x={x} y={y} width={32} height={22} rx={4} style={dl(i)} />
          <path className="hx-o" d={ok ? `M${x + 10} ${y + 11}l4 4 8-9` : `M${x + 16} ${y + 6}v8M${x + 16} ${y + 17}v.1`} style={{ stroke: "#fff", strokeWidth: 2.2 }} />
        </g>
      );
    })}
    <g className="hx-swing">
      <circle className="hx-fill-white" cx={116} cy={92} r={22} fillOpacity={0.9} /><circle {...D} cx={116} cy={92} r={22} style={dl(3)} />
      <path className="hx-o" d="M132 108l16 16" style={{ strokeWidth: 3.6 }} />
      <path className="hx-o" d="M106 94l7 7 12-14" style={{ stroke: "#34d399", strokeWidth: 3 }} />
    </g>
    <Sparks x={134} y={34} />
  </Spot>
);

/** Unreliable infrastructure: server rack with a fault. */
export const ServerDown = ({ className }: P) => (
  <Spot title="Unreliable infrastructure" className={className}>
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect className="hx-fill-blue-soft" x={34} y={32 + i * 30} width={74} height={24} rx={4} transform="translate(4 4)" />
        <rect className={i === 1 ? "hx-fill-coral" : "hx-fill-blue"} x={30} y={28 + i * 30} width={74} height={24} rx={4} /><rect {...D} x={30} y={28 + i * 30} width={74} height={24} rx={4} style={dl(i)} />
        <circle className={i === 1 ? "hx-fill-white hx-dotpulse" : "hx-fill-mint"} cx={42} cy={40 + i * 30} r={3.5} />
        <path className="hx-o" d={`M54 ${40 + i * 30}h40`} style={{ stroke: "#fff", strokeWidth: 2 }} />
      </g>
    ))}
    <path className="hx-o" d="M30 90h74M66 28l8 12-10 6 8 10" style={{ opacity: 0 }} />
    <path className="hx-o hx-dotpulse" d="M60 70l6 6-6 6 6 6" style={{ stroke: "#fff", strokeWidth: 2 }} />
    <g className="hx-badge-pop">
      <path className="hx-fill-amber" d="M122 56l24 44h-48z" /><L d="M122 56l24 44h-48z" n={3} />
      <path className="hx-o" d="M122 70v14M122 92v.1" style={{ strokeWidth: 3.2 }} />
    </g>
    <path className="hx-o hx-dotpulse" d="M60 14q-6-8 2-12M74 16q-6-8 2-12" style={GREY} />
    <L d="M24 124h90" n={4} />
    <Sparks x={134} y={24} />
  </Spot>
);

/** Security blind spot: a network with one node in the dark. */
export const BlindSpot = ({ className }: P) => (
  <Spot title="Security blind spots" className={className}>
    <L d="M80 78L36 40M80 78l48-34M80 78L40 118M80 78l50 40" n={0} />
    {[[36, 40, "hx-fill-blue"], [128, 44, "hx-fill-mint"], [130, 118, "hx-fill-blue"]].map(([x, y, c], i) => (
      <g key={i}><circle className={c as string} cx={x as number} cy={y as number} r={11} /><circle {...D} cx={x as number} cy={y as number} r={11} style={dl(i + 1)} /></g>
    ))}
    <circle className="hx-fill-dark" cx={40} cy={118} r={11} opacity={0.8} /><circle {...D} cx={40} cy={118} r={11} style={{ strokeDasharray: "3 3" }} />
    <path className="hx-o" d="M36 114l8 8M44 114l-8 8" style={{ stroke: "#fff", strokeWidth: 1.8 }} />
    <circle className="hx-fill-white" cx={80} cy={78} r={22} /><circle {...D} cx={80} cy={78} r={22} style={dl(0)} />
    <path className="hx-fill-blue" d="M80 66c-9 0-16 6-20 12 4 6 11 12 20 12s16-6 20-12c-4-6-11-12-20-12z" /><L d="M60 78c4-6 11-12 20-12s16 6 20 12c-4 6-11 12-20 12s-16-6-20-12z" n={2} />
    <circle className="hx-fill-white" cx={80} cy={78} r={6} /><circle className="hx-fill-dark" cx={80} cy={78} r={3} />
    <path className="hx-o" d="M62 96l36-36" style={{ stroke: "#f08a77", strokeWidth: 3.2 }} />
    <Sparks x={134} y={90} />
  </Spot>
);

/** Backup uncertainty: backup disk that was never restore-tested. */
export const UntestedBackup = ({ className }: P) => (
  <Spot title="Untested backup" className={className}>
    <path className="hx-fill-blue-soft" d="M28 56h96v60a48 12 0 01-96 0z" transform="translate(5 5)" />
    <path className="hx-fill-blue" d="M28 52v62a48 12 0 0096 0V52z" /><L d="M28 52v62a48 12 0 0096 0V52" />
    <ellipse className="hx-fill-white" cx={76} cy={52} rx={48} ry={12} /><ellipse {...D} cx={76} cy={52} rx={48} ry={12} style={dl(1)} />
    <path className="hx-o" d="M28 82a48 12 0 0096 0M28 100a48 12 0 0096 0" style={{ stroke: "#fff", opacity: 0.6 }} />
    <circle className="hx-fill-mint" cx={44} cy={112} r={0} />
    <g className="hx-swing">
      <circle className="hx-fill-amber" cx={118} cy={34} r={22} /><circle {...D} cx={118} cy={34} r={22} style={dl(3)} />
      <path className="hx-o" d="M110 28a8 8 0 1116 0c0 6-8 7-8 14M118 50v.1" style={{ strokeWidth: 3.2 }} />
    </g>
    <path className="hx-o" d="M60 24a20 20 0 0136 0M92 14l4 10-10 2" style={{ stroke: "#f08a77", strokeWidth: 2.4 }} />
    <Sparks x={20} y={26} />
  </Spot>
);

/** Multi-site organization: head office linked to branches. */
export const MultiSite = ({ className }: P) => (
  <Spot title="Multi-site organization" className={className}>
    <L d="M80 56L32 104M80 56l48 48M80 56V32" n={0} />
    <circle className="hx-o hx-dotpulse" cx={80} cy={80} r={3} style={{ fill: "#3b82f6" }} />
    <rect className="hx-fill-blue" x={60} y={44} width={40} height={48} rx={3} /><rect {...D} x={60} y={44} width={40} height={48} rx={3} style={dl(1)} />
    {[0, 1, 2].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} className="hx-fill-white" x={67 + c * 16} y={51 + r * 12} width={9} height={7} rx={1.5} />))}
    <rect className="hx-fill-amber" x={74} y={80} width={12} height={12} />
    {[[14, 104, "hx-fill-mint"], [108, 104, "hx-fill-coral"]].map(([x, y, c], i) => (
      <g key={i}>
        <path className={c as string} d={`M${x} ${(y as number) + 24}V${(y as number) + 4}l16-12 16 12v20z`} /><L d={`M${x} ${(y as number) + 24}V${(y as number) + 4}l16-12 16 12v20zM${(x as number) - 4} ${(y as number) + 24}h40`} n={i + 2} />
        <rect className="hx-fill-white" x={(x as number) + 11} y={(y as number) + 8} width={10} height={16} rx={1} />
      </g>
    ))}
    <circle className="hx-fill-white" cx={80} cy={18} r={12} /><circle {...D} cx={80} cy={18} r={12} style={dl(4)} />
    <path className="hx-o" d="M74 18h12M80 12c-4 3-4 9 0 12M80 12c4 3 4 9 0 12" style={{ strokeWidth: 1.4 }} />
    <Sparks x={130} y={26} />
  </Spot>
);

/** One technology partner: puzzle pieces fitting into one picture. */
export const OnePartner = ({ className }: P) => (
  <Spot title="One technology partner" className={className}>
    <path className="hx-fill-blue" d="M20 30h40a8 8 0 0116 0h4v40H20z" transform="translate(0 0)" /><L d="M20 30h40a8 8 0 0116 0h4v40H20z" />
    <path className="hx-fill-coral" d="M80 30h56v40h-24a8 8 0 00-16 0H80z" /><L d="M80 30h56v40h-24a8 8 0 00-16 0H80z" n={1} />
    <path className="hx-fill-mint" d="M20 74h56a8 8 0 010 16v36H20z" opacity={0} />
    <path className="hx-fill-mint" d="M20 74h40a8 8 0 0116 0h4v52H20z" /><L d="M20 74h40a8 8 0 0116 0h4v52H20z" n={2} />
    <g className="hx-pin"><path className="hx-fill-amber" d="M84 74h24a8 8 0 0116 0h12v52H84z" /><L d="M84 74h24a8 8 0 0116 0h12v52H84z" n={3} /></g>
    <path className="hx-o" d="M32 50h28M96 50h28M30 100l12-12 10 8 10-12M96 100h40M96 112h24" style={{ stroke: "#fff", strokeWidth: 2.4 }} />
    <circle className="hx-fill-white hx-badge-pop" cx={80} cy={72} r={11} /><circle {...D} cx={80} cy={72} r={11} style={dl(4)} />
    <path className="hx-o hx-pen" d="M74 72l4 4 8-9" style={{ stroke: "#34d399", strokeWidth: 2.6 }} />
    <Sparks x={140} y={20} />
  </Spot>
);

/** SaaS platform: one cloud serving separate tenants. */
export const SaasPlatform = ({ className }: P) => (
  <Spot title="SaaS platform" className={className}>
    <path className="hx-fill-blue-soft" d="M44 62a20 20 0 013-39 28 28 0 0154-6 24 24 0 0111 45z" transform="translate(5 5)" />
    <path className="hx-fill-white" d="M44 62a20 20 0 013-39 28 28 0 0154-6 24 24 0 0111 45z" /><L d="M44 62a20 20 0 013-39 28 28 0 0154-6 24 24 0 0111 45z" />
    <path className="hx-o" d="M68 40h24M68 48h16" style={GREY} /><circle className="hx-fill-blue" cx={56} cy={42} r={5} />
    <L d="M50 68v20M80 68v20M110 68v20" n={1} />
    {[[28, "hx-fill-coral"], [58, "hx-fill-amber"], [88, "hx-fill-mint"]].map(([x, c], i) => (
      <g key={i}>
        <rect className={c as string} x={x as number} y={92} width={44} height={32} rx={5} /><rect {...D} x={x as number} y={92} width={44} height={32} rx={5} style={dl(i + 1)} />
        <circle className="hx-fill-white" cx={(x as number) + 13} cy={104} r={5} /><path className="hx-o" d={`M${(x as number) + 22} 102h14M${(x as number) + 22} 108h10M${(x as number) + 8} 116h28`} style={{ stroke: "#fff", strokeWidth: 1.6 }} />
      </g>
    ))}
    <path className="hx-fill-metal" d="M136 98a10 10 0 0120 0v4h-20z" opacity={0} />
    <rect className="hx-fill-white" x={134} y={96} width={16} height={14} rx={2} /><rect {...D} x={134} y={96} width={16} height={14} rx={2} style={dl(4)} />
    <path className="hx-o" d="M138 96v-4a4 4 0 018 0v4" />
    <Sparks x={20} y={26} />
  </Spot>
);

/** Small clinic: building with a cross, laptop login and backup. */
export const ClinicIT = ({ className }: P) => (
  <Spot title="Clinic IT" className={className}>
    <path className="hx-fill-white" d="M22 128V62l40-26 40 26v66z" /><L d="M22 128V62l40-26 40 26v66zM14 128h96" />
    <circle className="hx-fill-coral" cx={62} cy={62} r={14} /><circle {...D} cx={62} cy={62} r={14} style={dl(1)} />
    <path className="hx-o" d="M62 55v14M55 62h14" style={{ stroke: "#fff", strokeWidth: 3.2 }} />
    <rect className="hx-fill-blue-soft" x={34} y={88} width={18} height={18} rx={2} /><rect className="hx-fill-blue-soft" x={72} y={88} width={18} height={18} rx={2} />
    <rect className="hx-fill-amber" x={54} y={100} width={16} height={28} rx={2} /><L d="M54 100h16v28H54z" n={2} />
    <rect className="hx-fill-dark" x={96} y={78} width={46} height={32} rx={4} /><rect {...D} x={96} y={78} width={46} height={32} rx={4} style={dl(2)} />
    <rect className="hx-fill-blue" x={100} y={82} width={38} height={24} rx={1} />
    <circle className="hx-fill-white" cx={112} cy={92} r={4} /><path className="hx-o" d="M120 90h14M120 96h10" style={{ stroke: "#fff", strokeWidth: 1.6 }} />
    <path className="hx-fill-metal" d="M90 110h58l-4 8H94z" fill="#cbd5e1" /><L d="M90 110h58l-4 8H94z" n={2} />
    <g className="hx-badge-pop"><circle className="hx-fill-mint" cx={136} cy={44} r={15} /><circle {...D} cx={136} cy={44} r={15} style={dl(3)} /><rect className="hx-fill-white" x={129} y={43} width={14} height={10} rx={2} /><path className="hx-o" d="M132 43v-3a4 4 0 018 0v3" style={{ stroke: "#fff", strokeWidth: 2 }} /></g>
    <Sparks x={26} y={26} />
  </Spot>
);

/** Education / campus: school building with a book and a cap. */
export const CampusEdu = ({ className }: P) => (
  <Spot title="Education" className={className}>
    <path className="hx-fill-white" d="M20 126V70l60-34 60 34v56z" /><L d="M20 126V70l60-34 60 34v56zM12 126h136" />
    <path className="hx-fill-blue" d="M20 70l60-34 60 34z" /><L d="M20 70l60-34 60 34z" n={1} />
    {[34, 62, 90, 118].map((x) => <rect key={x} className="hx-fill-blue-soft" x={x - 6} y={86} width={12} height={22} rx={1} style={{ stroke: "#1f2937", strokeWidth: 1.4 }} />)}
    <rect className="hx-fill-amber" x={68} y={102} width={24} height={24} rx={2} /><L d="M68 102h24v24H68zM80 102v24" n={2} />
    <circle className="hx-fill-white" cx={80} cy={58} r={11} /><circle {...D} cx={80} cy={58} r={11} style={dl(2)} />
    <path className="hx-o" d="M80 52v6l4 3" />
    <path className="hx-fill-dark hx-badge-pop" d="M132 14l24 9-24 9-24-9z" /><L d="M132 14l24 9-24 9-24-9zM120 28v8c0 6 24 6 24 0v-8M156 23v14" n={3} />
    <Sparks x={26} y={24} />
  </Spot>
);

/** Manufacturing: factory with a monitored uptime signal. */
export const FactoryOps = ({ className }: P) => (
  <Spot title="Manufacturing" className={className}>
    <rect className="hx-fill-dark" x={34} y={32} width={14} height={34} /><rect className="hx-fill-dark" x={64} y={44} width={14} height={22} />
    <path className="hx-o hx-dotpulse" d="M41 24q-6-8 2-14M71 36q-6-8 2-14" style={GREY} />
    <path className="hx-fill-blue" d="M16 126V74l34 20V74l34 20V74l34 20V54h26v72z" /><L d="M16 126V74l34 20V74l34 20V74l34 20V54h26v72zM10 126h140" n={1} />
    {[0, 1, 2].map((i) => <rect key={i} className="hx-fill-white" x={26 + i * 30} y={106} width={16} height={12} rx={2} />)}
    <circle className="hx-fill-white" cx={128} cy={92} r={14} /><circle {...D} cx={128} cy={92} r={14} style={dl(3)} />
    <path className="hx-o hx-dotpulse" d="M120 92h4l3-6 4 12 3-6h4" style={{ stroke: "#34d399", strokeWidth: 1.8 }} />
    <g className="hx-spin"><circle className="hx-fill-amber" cx={140} cy={30} r={13} /><circle {...D} cx={140} cy={30} r={13} style={dl(2)} />{[0, 60, 120, 180, 240, 300].map((a) => <rect key={a} className="hx-fill-amber" x={138} y={14} width={4} height={6} transform={`rotate(${a} 140 30)`} />)}<circle className="hx-fill-white" cx={140} cy={30} r={4.5} /></g>
    <Sparks x={20} y={40} />
  </Spot>
);

/** Small business / retail shop with a network node. */
export const SmallBusiness = ({ className }: P) => (
  <Spot title="Small and medium business" className={className}>
    <rect className="hx-fill-white" x={22} y={66} width={116} height={62} rx={2} /><L d="M22 66h116v62H22z" />
    <path className="hx-fill-blue" d="M14 66l10-30h112l10 30z" /><L d="M14 66l10-30h112l10 30z" n={1} />
    {[0, 1, 2, 3].map((i) => <path key={i} className={i % 2 ? "hx-fill-white" : "hx-fill-coral"} d={`M${14 + i * 36.5} 66l${i === 0 ? 10 : 2.5}-30h${i === 3 ? 0 : 0}`} opacity={0} />)}
    <path className="hx-fill-coral" d="M26 36h27l-5 30H20zM80 36h27l5 30H75z" opacity={0.9} />
    <rect className="hx-fill-blue-soft" x={32} y={78} width={44} height={32} rx={2} style={{ stroke: "#1f2937", strokeWidth: 1.4 }} />
    <rect className="hx-fill-amber" x={92} y={88} width={30} height={40} rx={2} /><L d="M92 88h30v40H92z" n={2} />
    <circle className="hx-fill-dark" cx={116} cy={110} r={1.8} />
    <rect className="hx-fill-white" x={36} y={86} width={14} height={14} rx={2} /><rect className="hx-fill-mint" x={54} y={86} width={14} height={14} rx={2} />
    <g className="hx-pin"><rect className="hx-fill-coral" x={52} y={14} width={56} height={16} rx={8} /><rect {...D} x={52} y={14} width={56} height={16} rx={8} style={dl(3)} /><text x={80} y={26} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={800} fontSize={10} fill="#fff">OPEN</text></g>
    <Sparks x={142} y={46} />
  </Spot>
);

/** Hero: the business gets on with its day while IT is looked after. */
export const ItHero = ({ className }: P) => (
  <Hero title="You focus on your business. We take care of your IT." className={className}>
    <Card x={176} y={42} w={246} h={196} r={12} />
    <path {...D} d="M176 70h246" style={dl(1)} />
    <circle className="hx-fill-coral" cx={192} cy={56} r={4} /><circle className="hx-fill-amber" cx={206} cy={56} r={4} /><circle className="hx-fill-mint" cx={220} cy={56} r={4} />
    {[[196, "hx-fill-blue", "Servers"], [262, "hx-fill-mint", "Backup"], [328, "hx-fill-amber", "Network"]].map(([x, c, t], i) => (
      <g key={i}>
        <rect className="hx-fill-white" x={x as number} y={88} width={56} height={52} rx={8} /><rect {...D} x={x as number} y={88} width={56} height={52} rx={8} style={dl(i + 2)} />
        <circle className={c as string} cx={(x as number) + 28} cy={108} r={11} />
        <path className="hx-o" d={`M${(x as number) + 22} 108l4 4 8-9`} style={{ stroke: "#fff", strokeWidth: 2.4 }} />
        <text x={(x as number) + 28} y={132} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={700} fontSize={9} fill="#64748b">{t}</text>
      </g>
    ))}
    <path className="hx-fill-blue-soft" d="M196 158h200v14H196z" opacity={0} />
    <path className="hx-o" d="M196 168h132M196 182h96M196 196h118" style={{ stroke: "#cbd5e1" }} />
    <rect className="hx-fill-mint" x={340} y={186} width={64} height={30} rx={15} /><rect {...D} x={340} y={186} width={64} height={30} rx={15} style={dl(5)} />
    <text x={372} y={206} textAnchor="middle" fontFamily="Arial, sans-serif" fontWeight={800} fontSize={11} fill="#fff">All good</text>
    <Person x={104} shirt="blue" armR={[34, -22]} />
    <g className="hx-pin"><path className="hx-fill-mint" transform="translate(150 78) scale(1.2)" d={SHIELD} /><path className="hx-o" transform="translate(150 78) scale(1.2)" d={SHIELD} /><path className="hx-o" d="M143 78l5 5 10-11" style={WHITE_PEN} /></g>
    <Confetti pts={[[60, 100, "amber"], [440, 40, "mint"], [150, 232, "coral"]]} />
    <Sparks x={440} y={110} />
  </Hero>
);

export const SPOT_LIBRARY_JWITHKP: { id: string; label: string; Component: ComponentType<P> }[] = [
  { id: "website", label: "Website development", Component: WebsiteBuild },
  { id: "ecommerce", label: "E-commerce", Component: EcommerceStore },
  { id: "fim", label: "File integrity", Component: FileIntegrity },
  { id: "assessment", label: "IT assessment", Component: AssessmentReview },
  { id: "unreliable", label: "Unreliable infrastructure", Component: ServerDown },
  { id: "blind-spots", label: "Security blind spots", Component: BlindSpot },
  { id: "untested-backup", label: "Backup uncertainty", Component: UntestedBackup },
  { id: "multi-site", label: "Multi-site organizations", Component: MultiSite },
  { id: "one-partner", label: "One technology partner", Component: OnePartner },
  { id: "saas", label: "SaaS platforms", Component: SaasPlatform },
  { id: "clinic", label: "Clinics", Component: ClinicIT },
  { id: "education", label: "Education", Component: CampusEdu },
  { id: "manufacturing", label: "Manufacturing", Component: FactoryOps },
  { id: "smb", label: "Small & medium business", Component: SmallBusiness },
];

export function SpotGalleryJwithkp({ className }: P) {
  return (
    <div className={`hx-spots hx-gallery ${className ?? ""}`}>
      {SPOT_LIBRARY_JWITHKP.map(({ id, label, Component }) => (
        <figure key={id} className="hx-fig"><Component /><figcaption>{label}</figcaption></figure>
      ))}
    </div>
  );
}

