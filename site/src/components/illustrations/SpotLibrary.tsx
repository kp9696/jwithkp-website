import type { ComponentType } from "react";
import { D, dl, Sparks, Spot } from "./Spots";
import "./hrms-motion.css";

type P = { className?: string };
export const Soft = ({ d, cls = "hx-fill-blue-soft" }: { d: string; cls?: string }) => <path className={cls} d={d} transform="translate(5 5)" />;
export const L = ({ d, n = 0 }: { d: string; n?: number }) => <path {...D} d={d} style={dl(n)} />;

export const Payslip = ({ className }: P) => (
  <Spot title="Payslip" className={className}>
    <Soft d="M46 24h72v96l-9 -6 -9 6 -9 -6 -9 6 -9 -6 -9 6 -9 -6 -9 6z" />
    <L d="M46 24h72v96l-9 -6 -9 6 -9 -6 -9 6 -9 -6 -9 6 -9 -6 -9 6z" />
    <rect className="hx-fill-coral" x={54} y={32} width={26} height={7} rx={2} />
    <L d="M54 54h40M54 64h30M54 74h36M54 88h56" n={2} />
    <path className="hx-o" d="M54 102h18" /><path className="hx-o hx-pen" d="M90 102h20" />
    {[118, 110, 102].map((y, i) => (
      <g key={y}><ellipse className="hx-fill-amber" cx={126} cy={y} rx={14} ry={5} /><ellipse {...D} cx={126} cy={y} rx={14} ry={5} style={dl(3 + i)} /></g>
    ))}
    <Sparks x={134} y={80} />
  </Spot>
);

export const LeaveBeach = ({ className }: P) => (
  <Spot title="Time off" className={className}>
    <circle className="hx-fill-amber" cx={128} cy={32} r={10} />
    <Soft cls="hx-fill-coral-soft" d="M36 84C36 50 124 50 124 84C114 76 104 76 96 84C88 76 72 76 64 84C56 76 46 76 36 84Z" />
    <path className="hx-fill-coral" d="M36 84C36 50 124 50 124 84C114 76 104 76 96 84C88 76 72 76 64 84C56 76 46 76 36 84Z" />
    <L d="M36 84C36 50 124 50 124 84C114 76 104 76 96 84C88 76 72 76 64 84C56 76 46 76 36 84Z" />
    <L d="M80 56V128M24 128h112" n={2} />
    <path className="hx-o" d="M34 140c8-6 14 6 22 0s14 6 22 0 14 6 22 0 14 6 22 0" />
    <rect className="hx-fill-blue" x={100} y={108} width={24} height={18} rx={3} /><rect {...D} x={98} y={106} width={24} height={18} rx={3} style={dl(4)} />
    <path className="hx-o" d="M105 106v-4h10v4" />
    <Sparks x={26} y={50} />
  </Spot>
);

export const WelcomeBadge = ({ className }: P) => (
  <Spot title="Welcome aboard" className={className}>
    <L d="M58 44L80 14L102 44" />
    <rect className="hx-fill-blue-soft" x={45} y={47} width={80} height={70} rx={6} />
    <rect {...D} x={40} y={42} width={80} height={70} rx={6} style={dl(1)} />
    <circle className="hx-fill-coral" cx={62} cy={68} r={9} /><circle {...D} cx={62} cy={68} r={9} style={dl(2)} />
    <L d="M48 98c0-10 28-10 28 0M84 62h26M84 72h20M84 82h24" n={3} />
    <rect className="hx-fill-mint" x={48} y={100} width={64} height={5} rx={2} />
    <Sparks x={136} y={52} /><Sparks x={26} y={96} />
  </Spot>
);

export const OrgChart = ({ className }: P) => (
  <Spot title="Team structure" className={className}>
    <L d="M80 46V70M36 92V70H124V92M80 70V92" />
    {[[80, 34, "coral"], [36, 104, "blue"], [80, 104, "mint"], [124, 104, "blue-soft"]].map(([x, y, c], i) => (
      <g key={i}>
        <circle className={`hx-fill-${c}`} cx={x as number} cy={y as number} r={12} /><circle {...D} cx={x as number} cy={y as number} r={12} style={dl(i + 1)} />
        <circle className="hx-o" cx={x as number} cy={(y as number) - 3} r={3} /><path className="hx-o" d={`M${(x as number) - 6} ${(y as number) + 7}c0-6 12-6 12 0`} />
      </g>
    ))}
    <Sparks x={128} y={32} />
  </Spot>
);

export const EmptyInbox = ({ className }: P) => (
  <Spot title="All caught up" className={className}>
    <Soft d="M28 92L48 54H112L132 92V122H28Z" cls="hx-fill-blue-soft" />
    <L d="M28 92L48 54H112L132 92V122H28Z" />
    <L d="M28 92H62C62 102 98 102 98 92H132" n={2} />
    <circle className="hx-fill-mint hx-badge-pop" cx={80} cy={32} r={13} /><circle {...D} cx={80} cy={32} r={13} style={dl(3)} />
    <L d="M74 32l5 5 8-10" n={4} />
    <Sparks x={116} y={34} />
  </Spot>
);

export const Recognition = ({ className }: P) => (
  <Spot title="Award and recognition" className={className}>
    <path className="hx-fill-coral" d="M64 86L54 128L70 120L78 130L84 92Z" /><path className="hx-fill-blue" d="M96 86L106 128L90 120L82 130L76 92Z" />
    <L d="M64 86L54 128L70 120L78 130L84 92M96 86L106 128L90 120L82 130L76 92" n={1} />
    <circle className="hx-fill-amber" cx={80} cy={60} r={28} /><circle {...D} cx={80} cy={60} r={28} style={dl(2)} /><circle {...D} cx={80} cy={60} r={20} style={dl(3)} />
    <path className="hx-fill-white" d="M80 49l3.5 7.2 7.9 1.1-5.7 5.6 1.4 7.9L80 67l-7.1 3.7 1.4-7.9-5.7-5.6 7.9-1.1z" />
    <L d="M80 49l3.5 7.2 7.9 1.1-5.7 5.6 1.4 7.9L80 67l-7.1 3.7 1.4-7.9-5.7-5.6 7.9-1.1z" n={4} />
    <Sparks x={30} y={40} /><Sparks x={136} y={30} />
  </Spot>
);

export const Hiring = ({ className }: P) => (
  <Spot title="Open positions" className={className}>
    <rect className="hx-fill-blue-soft" x={41} y={63} width={88} height={60} rx={7} />
    <rect {...D} x={36} y={58} width={88} height={60} rx={7} />
    <L d="M64 58V48a6 6 0 016-6h20a6 6 0 016 6v10M36 84H124" n={2} />
    <rect className="hx-fill-amber" x={72} y={78} width={16} height={12} rx={2} /><rect {...D} x={72} y={78} width={16} height={12} rx={2} style={dl(3)} />
    <circle className="hx-fill-mint hx-badge-pop" cx={124} cy={48} r={13} /><circle {...D} cx={124} cy={48} r={13} style={dl(4)} />
    <L d="M124 42v12M118 48h12" n={5} />
    <Sparks x={30} y={44} />
  </Spot>
);

export const SecureData = ({ className }: P) => (
  <Spot title="Secure payroll data" className={className}>
    <Soft d="M80 22l40 14v34c0 28-18 46-40 56-22-10-40-28-40-56V36z" />
    <L d="M80 22l40 14v34c0 28-18 46-40 56-22-10-40-28-40-56V36z" />
    <rect className="hx-fill-coral" x={64} y={66} width={32} height={26} rx={4} /><rect {...D} x={64} y={66} width={32} height={26} rx={4} style={dl(2)} />
    <L d="M70 66V58a10 10 0 0120 0v8" n={3} />
    <circle className="hx-fill-white" cx={80} cy={78} r={3} /><path className="hx-o" d="M80 80v5" />
    <Sparks x={130} y={30} />
  </Spot>
);

export const ErrorOops = ({ className }: P) => (
  <Spot title="Something went wrong" className={className}>
    <Soft d="M46 24H100L120 44V126H46Z" cls="hx-fill-coral-soft" />
    <L d="M46 24H100L120 44V126H46ZM100 24V44H120" />
    <circle className="hx-fill-coral" cx={83} cy={80} r={20} /><circle {...D} cx={83} cy={80} r={20} style={dl(2)} />
    <path className="hx-o" d="M83 70v12M83 90h.01" style={{ strokeWidth: 2.4 }} />
    <L d="M52 108l10 8-6 8" n={3} />
    <Sparks x={134} y={64} />
  </Spot>
);

export const Learning = ({ className }: P) => (
  <Spot title="Learning and training" className={className}>
    <path className="hx-fill-blue-soft" d="M80 66C64 56 44 56 30 62V124C44 118 64 118 80 128Z" transform="translate(3 3)" />
    <path className="hx-fill-coral-soft" d="M80 66C96 56 116 56 130 62V124C116 118 96 118 80 128Z" transform="translate(3 3)" />
    <L d="M80 66C64 56 44 56 30 62V124C44 118 64 118 80 128ZM80 66C96 56 116 56 130 62V124C116 118 96 118 80 128Z" />
    <L d="M40 76c10-2 20 0 30 4M40 88c10-2 20 0 30 4M90 80c10-4 20-6 30-4M90 92c10-4 20-6 30-4" n={2} />
    <path className="hx-fill-blue" d="M80 14L110 28L80 42L50 28Z" /><L d="M80 14L110 28L80 42L50 28ZM110 28V42" n={3} />
    <circle className="hx-fill-amber" cx={110} cy={44} r={3} />
    <Sparks x={134} y={64} />
  </Spot>
);

export const SPOT_LIBRARY: { id: string; label: string; Component: ComponentType<P> }[] = [
  { id: "payslip", label: "Payslip", Component: Payslip },
  { id: "leave", label: "Time off", Component: LeaveBeach },
  { id: "welcome", label: "Onboarding", Component: WelcomeBadge },
  { id: "org", label: "Team / org chart", Component: OrgChart },
  { id: "inbox", label: "All caught up", Component: EmptyInbox },
  { id: "award", label: "Recognition", Component: Recognition },
  { id: "hiring", label: "Hiring", Component: Hiring },
  { id: "secure", label: "Data security", Component: SecureData },
  { id: "error", label: "Error / oops", Component: ErrorOops },
  { id: "learning", label: "Learning", Component: Learning },
];

export function SpotGallery({ className }: P) {
  return (
    <div className={`hx-spots hx-gallery ${className ?? ""}`}>
      {SPOT_LIBRARY.map(({ id, label, Component }) => (
        <figure key={id} className="hx-fig"><Component /><figcaption>{label}</figcaption></figure>
      ))}
    </div>
  );
}
