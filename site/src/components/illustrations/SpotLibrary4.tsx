import type { ComponentType } from "react";
import { D, dl, Sparks, Spot } from "./Spots";
import { Soft, L } from "./SpotLibrary";
import "./hrms-motion.css";

type P = { className?: string };
const STAIRS = "M24 126V106H52V86H80V66H108V46H136V126Z";

export const Promotion = ({ className }: P) => (
  <Spot title="Promotion and growth" className={className}>
    <Soft d={STAIRS} />
    <path className="hx-fill-blue-soft" d={STAIRS} /><L d={STAIRS} />
    <L d="M122 46V18" n={2} /><g className="hx-arrow"><path className="hx-fill-coral" d="M122 18l20 7-20 7z" /><L d="M122 18l20 7-20 7z" n={3} /></g>
    <circle className="hx-fill-amber" cx={66} cy={74} r={6} /><circle {...D} cx={66} cy={74} r={6} style={dl(4)} /><L d="M66 80v6" n={5} />
    <Sparks x={34} y={70} />
  </Spot>
);

export const OfferLetter = ({ className }: P) => (
  <Spot title="Offer letter" className={className}>
    <rect className="hx-fill-white" x={44} y={30} width={72} height={52} rx={3} /><rect {...D} x={44} y={30} width={72} height={52} rx={3} />
    <L d="M54 44h32M54 54h42M54 64h26" n={1} />
    <Soft d="M28 62h104v58a6 6 0 01-6 6H34a6 6 0 01-6-6z" />
    <path className="hx-fill-blue-soft" d="M28 62h104v58a6 6 0 01-6 6H34a6 6 0 01-6-6z" /><L d="M28 62h104v58a6 6 0 01-6 6H34a6 6 0 01-6-6zM28 62L80 100L132 62" n={2} />
    <circle className="hx-fill-amber hx-badge-pop" cx={80} cy={102} r={11} /><circle {...D} cx={80} cy={102} r={11} style={dl(4)} /><path className="hx-fill-white" d="M80 96l2 4 4.5.6-3.2 3 .8 4.4-4.1-2.2-4.1 2.2.8-4.4-3.2-3 4.5-.6z" />
    <Sparks x={132} y={40} />
  </Spot>
);

export const Announcement = ({ className }: P) => (
  <Spot title="Company announcement" className={className}>
    <path className="hx-fill-blue-soft" d="M45 75L113 47V111L45 89Z" />
    <path className="hx-fill-coral" d="M40 70L108 42V106L40 84Z" /><L d="M40 70L108 42V106L40 84Z" />
    <rect className="hx-fill-blue" x={28} y={66} width={16} height={22} rx={3} /><rect {...D} x={28} y={66} width={16} height={22} rx={3} style={dl(1)} />
    <L d="M44 88v20a6 6 0 006 6h6V90" n={2} />
    <path className="hx-o hx-spark" d="M118 60c8 6 8 22 0 28M128 50c14 12 14 38 0 50" />
    <Sparks x={124} y={36} />
  </Spot>
);

export const RewardGift = ({ className }: P) => (
  <Spot title="Rewards" className={className}>
    <g className="hx-pin">
      <rect className="hx-fill-blue" x={42} y={72} width={80} height={56} rx={3} /><rect {...D} x={40} y={70} width={80} height={56} rx={3} />
      <rect className="hx-fill-amber" x={34} y={54} width={92} height={18} rx={3} /><rect {...D} x={34} y={54} width={92} height={18} rx={3} style={dl(1)} />
      <rect className="hx-fill-coral" x={74} y={54} width={12} height={72} /><L d="M74 54v72M86 54v72" n={2} />
      <path className="hx-fill-coral" d="M80 54C60 26 40 38 56 54zM80 54C100 26 120 38 104 54z" /><L d="M80 54C60 26 40 38 56 54M80 54C100 26 120 38 104 54" n={3} />
    </g>
    <Sparks x={134} y={40} /><Sparks x={26} y={46} />
  </Spot>
);

export const Resume = ({ className }: P) => (
  <Spot title="Candidate resume" className={className}>
    <Soft d="M40 28h80v100H40z" />
    <rect className="hx-fill-white" x={40} y={28} width={80} height={100} rx={4} /><rect {...D} x={40} y={28} width={80} height={100} rx={4} />
    <L d="M96 18v22a6 6 0 01-12 0V22" n={1} />
    <circle className="hx-fill-coral" cx={64} cy={62} r={11} /><circle {...D} cx={64} cy={62} r={11} style={dl(2)} />
    <L d="M82 56h28M82 68h20M50 92h60M50 106h40" n={3} />
    <rect className="hx-fill-mint" x={50} y={114} width={34} height={5} rx={2} /><rect className="hx-fill-blue" x={88} y={114} width={22} height={5} rx={2} />
    <Sparks x={134} y={50} />
  </Spot>
);

export const Biometric = ({ className }: P) => (
  <Spot title="Biometric punch" className={className}>
    <Soft d="M54 36h52a18 18 0 0118 18v52a18 18 0 01-18 18H54a18 18 0 01-18-18V54a18 18 0 0118-18z" />
    <rect className="hx-fill-white" x={36} y={36} width={88} height={88} rx={18} /><rect {...D} x={36} y={36} width={88} height={88} rx={18} />
    <L d="M56 102V86a24 24 0 0148 0v16M64 106V86a16 16 0 0132 0v14M72 110V86a8 8 0 0116 0v10M80 86v18" n={1} />
    <g clipPath="none"><rect className="hx-scan" x={44} y={44} width={72} height={3} rx={1.5} /></g>
    <Sparks x={134} y={40} /><Sparks x={26} y={110} />
  </Spot>
);

export const SalaryHike = ({ className }: P) => (
  <Spot title="Salary increase" className={className}>
    {[122, 114, 106, 98].map((y, i) => (
      <g key={y}><ellipse className="hx-fill-amber" cx={56} cy={y} rx={24} ry={8} /><ellipse {...D} cx={56} cy={y} rx={24} ry={8} style={dl(i)} /></g>
    ))}
    <g className="hx-upload">
      <path className="hx-fill-blue-soft" d="M115 122V74H99L123 42L147 74H131V122Z" transform="translate(4 4)" />
      <path className="hx-fill-coral" d="M115 122V74H99L123 42L147 74H131V122Z" /><L d="M115 122V74H99L123 42L147 74H131V122Z" n={4} />
    </g>
    <Sparks x={30} y={70} /><Sparks x={90} y={36} />
  </Spot>
);

export const TaxCalculator = ({ className }: P) => (
  <Spot title="Tax calculator" className={className}>
    <Soft d="M44 24h72a8 8 0 018 8v88a8 8 0 01-8 8H44a8 8 0 01-8-8V32a8 8 0 018-8z" />
    <rect className="hx-fill-white" x={36} y={24} width={72} height={104} rx={8} /><rect {...D} x={36} y={24} width={72} height={104} rx={8} />
    <rect className="hx-fill-mint" x={44} y={32} width={56} height={22} rx={3} /><rect {...D} x={44} y={32} width={56} height={22} rx={3} style={dl(1)} />
    {[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => ({ r, c }))).map(({ r, c }) => (
      <rect key={`${r}${c}`} className={c === 2 && r === 2 ? "hx-fill-coral" : "hx-fill-blue-soft"} x={44 + c * 20} y={64 + r * 20} width={16} height={14} rx={3} />
    ))}
    <circle className="hx-fill-amber hx-badge-pop" cx={116} cy={38} r={15} /><circle {...D} cx={116} cy={38} r={15} style={dl(3)} />
    <L d="M109 46L123 30" n={4} /><circle className="hx-o" cx={110} cy={32} r={2.5} /><circle className="hx-o" cx={122} cy={44} r={2.5} />
    <Sparks x={134} y={80} />
  </Spot>
);

export const Directory = ({ className }: P) => (
  <Spot title="Employee directory" className={className}>
    <Soft d="M44 22h80a6 6 0 016 6v96a6 6 0 01-6 6H44z" />
    <rect className="hx-fill-blue-soft" x={44} y={22} width={80} height={108} rx={6} /><rect {...D} x={44} y={22} width={80} height={108} rx={6} />
    <rect className="hx-fill-coral" x={124} y={38} width={12} height={16} rx={2} /><rect className="hx-fill-amber" x={124} y={58} width={12} height={16} rx={2} /><rect className="hx-fill-mint" x={124} y={78} width={12} height={16} rx={2} />
    <path className="hx-o" d="M124 38h12v16h-12M124 58h12v16h-12M124 78h12v16h-12" />
    <circle className="hx-fill-white" cx={84} cy={60} r={14} /><circle {...D} cx={84} cy={60} r={14} style={dl(2)} />
    <circle className="hx-o" cx={84} cy={57} r={4} /><path className="hx-o" d="M76 68c0-8 16-8 16 0" />
    <L d="M62 92h44M68 104h32" n={3} />
    {[40, 74, 108].map((y) => <circle key={y} className="hx-fill-white hx-o" cx={44} cy={y} r={4} style={{ strokeWidth: 1.6 }} />)}
  </Spot>
);

export const Reminder = ({ className }: P) => (
  <Spot title="Reminder" className={className}>
    <g className="hx-ring">
      <path className="hx-fill-coral" d="M40 56a22 22 0 0128-26z" /><path className="hx-fill-coral" d="M120 56a22 22 0 00-28-26z" />
      <L d="M40 56a22 22 0 0128-26zM120 56a22 22 0 00-28-26z" />
    </g>
    <circle className="hx-fill-blue-soft" cx={85} cy={87} r={36} />
    <circle className="hx-fill-white" cx={80} cy={82} r={36} /><circle {...D} cx={80} cy={82} r={36} style={dl(1)} />
    <L d="M80 60v22l14 8" n={2} />
    <L d="M54 112l-8 14M106 112l8 14" n={3} />
    <circle className="hx-fill-coral" cx={80} cy={82} r={3} />
    <Sparks x={132} y={50} />
  </Spot>
);

export const SPOT_LIBRARY_4: { id: string; label: string; Component: ComponentType<P> }[] = [
  { id: "promotion", label: "Promotion", Component: Promotion },
  { id: "offer", label: "Offer letter", Component: OfferLetter },
  { id: "announce", label: "Announcement", Component: Announcement },
  { id: "reward", label: "Rewards", Component: RewardGift },
  { id: "resume", label: "Resume", Component: Resume },
  { id: "biometric", label: "Biometric", Component: Biometric },
  { id: "hike", label: "Salary hike", Component: SalaryHike },
  { id: "tax", label: "Tax calculator", Component: TaxCalculator },
  { id: "directory", label: "Directory", Component: Directory },
  { id: "reminder", label: "Reminder", Component: Reminder },
];

export function SpotGallery4({ className }: P) {
  return (
    <div className={`hx-spots hx-gallery ${className ?? ""}`}>
      {SPOT_LIBRARY_4.map(({ id, label, Component }) => (
        <figure key={id} className="hx-fig"><Component /><figcaption>{label}</figcaption></figure>
      ))}
    </div>
  );
}
