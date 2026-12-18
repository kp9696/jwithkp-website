import type { ComponentType } from "react";
import { D, dl, Sparks } from "./Spots";
import { Hero, Person, Confetti, Card, Tick, Lock, COL, GY } from "./HeroLibrary";
import "./hrms-motion.css";

type P = { className?: string };
const Pin = ({ x, y, c = "coral", s = 1 }: { x: number; y: number; c?: string; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} className="hx-pin">
    <path className={`hx-fill-${c}`} d="M0 40C0 40-22 16-22-2a22 22 0 0144 0C22 16 0 40 0 40z" /><path {...D} d="M0 40C0 40-22 16-22-2a22 22 0 0144 0C22 16 0 40 0 40z" />
    <circle className="hx-fill-white" cx={0} cy={-2} r={8} /><circle className="hx-o" cx={0} cy={-2} r={8} />
  </g>
);
const Headset = ({ x }: { x: number }) => (
  <g aria-hidden="true"><path className="hx-o" d={`M${x - 16} ${GY - 118}a16 16 0 0132 0`} style={{ strokeWidth: 3.2 }} /><path className="hx-o" d={`M${x + 16} ${GY - 118}v8q0 6-9 6`} style={{ strokeWidth: 2.4 }} /><circle className="hx-fill-coral hx-o" cx={x - 16} cy={GY - 116} r={4} /></g>
);
const Sticky = ({ x, y, c, r = 0 }: { x: number; y: number; c: string; r?: number }) => (
  <g transform={`rotate(${r} ${x + 16} ${y + 16})`}><rect className={`hx-fill-${c}`} x={x} y={y} width={32} height={32} rx={3} /><rect {...D} x={x} y={y} width={32} height={32} rx={3} /><path className="hx-o" d={`M${x + 6} ${y + 10}h20M${x + 6} ${y + 18}h14`} /></g>
);

export const DashboardHero = ({ className }: P) => (
  <Hero title="Analytics dashboard" className={className}>
    <Card x={112} y={36} w={300} h={196} n={0} />
    <path {...D} d="M112 62h300M146 36v196" style={dl(1)} />
    {[0, 1, 2].map((i) => <circle key={i} className={`hx-fill-${["coral", "amber", "mint"][i]}`} cx={128} cy={80 + i * 22} r={5} />)}
    {[["blue", 160], ["coral", 252], ["mint", 344]].map(([c, x], i) => (
      <g key={i}><rect className={`hx-fill-${c}`} x={x as number} y={72} width={72} height={36} rx={6} /><rect {...D} x={x as number} y={72} width={72} height={36} rx={6} style={dl(i + 2)} /><path className="hx-o" d={`M${(x as number) + 10} 84h28M${(x as number) + 10} 96h18`} style={{ stroke: "#fff", strokeWidth: 3 }} /></g>
    ))}
    {[["blue", 0, 40], ["coral", 1, 62], ["mint", 2, 48], ["amber", 3, 80], ["blue", 4, 56]].map(([c, i, h], k) => (
      <g key={k} className="hx-grow" style={dl(k + 2)}><rect className={`hx-fill-${c}`} x={166 + (i as number) * 24} y={218 - (h as number)} width={16} height={h as number} /><rect className="hx-o" x={166 + (i as number) * 24} y={218 - (h as number)} width={16} height={h as number} /></g>
    ))}
    <path className="hx-o hx-d" pathLength={1} d="M170 168L194 150L218 160L242 130L282 140" style={{ ...dl(5), stroke: "var(--coral)", strokeWidth: 2.4 }} />
    <g><circle cx={352} cy={168} r={26} pathLength={100} style={{ stroke: COL.coral, strokeWidth: 12, fill: "none", strokeDasharray: "42 58" }} transform="rotate(-90 352 168)" />
      <circle cx={352} cy={168} r={26} pathLength={100} style={{ stroke: COL.mint, strokeWidth: 12, fill: "none", strokeDasharray: "30 70", strokeDashoffset: -42 }} transform="rotate(-90 352 168)" />
      <circle cx={352} cy={168} r={26} pathLength={100} style={{ stroke: COL.blue, strokeWidth: 12, fill: "none", strokeDasharray: "28 72", strokeDashoffset: -72 }} transform="rotate(-90 352 168)" />
      <circle className="hx-o" cx={352} cy={168} r={32} /><circle className="hx-o" cx={352} cy={168} r={20} /></g>
    <path {...D} d="M322 214h60" style={dl(6)} />
    <Person x={62} shirt="blue" armR={[40, -30]} />
    <Confetti pts={[[430, 80, "amber"], [90, 60, "coral"], [440, 210, "mint"]]} />
    <Sparks x={430} y={36} />
  </Hero>
);

export const EmptyStateHero = ({ className }: P) => (
  <Hero title="Nothing here yet" className={className}>
    <path className="hx-fill-white" d="M110 130h70l16 20h96v84H110z" transform="translate(7 7)" style={{ fill: "var(--blue-soft)" }} />
    <path className="hx-fill-white" d="M110 130h70l16 20h96v84H110z" /><path className="hx-o" d="M110 130h70l16 20h96v84H110z" style={{ strokeDasharray: "5 5" }} />
    <path {...D} d="M110 160h182" style={dl(2)} />
    <g className="hx-pin"><circle className="hx-fill-coral" cx={201} cy={198} r={20} /><circle {...D} cx={201} cy={198} r={20} style={dl(3)} /><path className="hx-o" d="M201 188v20M191 198h20" style={{ stroke: "#fff", strokeWidth: 3.4 }} /></g>
    <path className="hx-fill-white" d="M250 70a12 12 0 010-22 16 16 0 0128-4 14 14 0 0120 8 11 11 0 013 18z" /><path {...D} d="M250 70a12 12 0 010-22 16 16 0 0128-4 14 14 0 0120 8 11 11 0 013 18z" style={dl(1)} />
    <path className="hx-o" d="M272 54c0-8 12-8 12 0 0 6-7 6-7 12M277 76h.01" style={{ strokeWidth: 2.6 }} />
    <Person x={378} shirt="mint" armL={[-34, -18]} />
    <g className="hx-arrow"><circle className="hx-fill-blue-soft" cx={326} cy={178} r={16} /><circle {...D} cx={326} cy={178} r={16} style={dl(4)} /><path {...D} d="M338 190l12 12" style={{ ...dl(4), strokeWidth: 4 }} /></g>
    <Confetti pts={[[80, 120, "amber"], [440, 120, "coral"], [150, 70, "blue"]]} />
    <Sparks x={120} y={100} />
  </Hero>
);

export const AttendanceHero = ({ className }: P) => (
  <Hero title="Attendance and punch-in" className={className}>
    <circle className="hx-fill-blue-soft" cx={248} cy={148} r={80} /><circle className="hx-fill-white" cx={240} cy={140} r={78} /><circle {...D} cx={240} cy={140} r={78} />
    <circle {...D} cx={240} cy={140} r={66} style={dl(1)} />
    {Array.from({ length: 12 }, (_, i) => <path key={i} className="hx-o" d="M240 80v8" transform={`rotate(${i * 30} 240 140)`} />)}
    <path {...D} d="M240 140V96" style={dl(2)} /><g className="hx-spin hx-fast" style={{ transformOrigin: "240px 140px", transformBox: "view-box" }}><path className="hx-o" d="M240 140L276 156" style={{ stroke: "var(--coral)", strokeWidth: 3 }} /></g>
    <circle className="hx-fill-coral" cx={240} cy={140} r={5} />
    <Card x={52} y={60} w={92} h={90} r={10} n={2} />
    <rect className="hx-fill-coral" x={52} y={60} width={92} height={20} rx={10} />
    {[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => ({ r, c }))).map(({ r, c }) => <circle key={`${r}${c}`} className={(r + c) % 3 === 0 ? "hx-fill-mint" : "hx-fill-blue-soft"} cx={72 + c * 26} cy={98 + r * 16} r={5} />)}
    <Pin x={372} y={78} s={1.1} />
    <Tick x={332} y={208} r={16} n={4} />
    <Person x={420} shirt="amber" armL={[-26, -34]} />
    <Confetti pts={[[80, 190, "amber"], [150, 40, "coral"], [450, 40, "blue"]]} />
    <Sparks x={340} y={60} />
  </Hero>
);

export const PayrollHero = ({ className }: P) => (
  <Hero title="Payroll processed" className={className}>
    <Card x={110} y={44} w={140} h={196} r={10} />
    <rect className="hx-fill-coral" x={124} y={58} width={50} height={12} rx={3} />
    <path {...D} d="M124 92h110M124 108h84M124 124h96M124 150h110" style={dl(2)} />
    <path className="hx-o" d="M124 176h40" /><path className="hx-o hx-pen" d="M186 176h46" />
    <path className="hx-fill-white" d="M110 240l14-8 14 8 14-8 14 8 14-8 14 8 14-8 14 8v-8H110z" />
    {[236, 226, 216, 206].map((y, i) => <g key={y}><ellipse className="hx-fill-amber" cx={310} cy={y} rx={32} ry={10} /><ellipse {...D} cx={310} cy={y} rx={32} ry={10} style={dl(i)} /></g>)}
    <g className="hx-upload"><circle className="hx-fill-amber" cx={310} cy={150} r={26} /><circle {...D} cx={310} cy={150} r={26} /><path {...D} d="M300 140h20M300 148h20M303 140c10 0 13 6 10 11-2 3-6 4-10 4l14 14" style={dl(2)} /></g>
    <path className="hx-o hx-lane" d="M252 130h22" style={{ strokeDasharray: "3 4", animation: "hx-lane 1.2s linear infinite" }} />
    <Person x={410} shirt="mint" armL={[-34, -30]} />
    <Tick x={242} y={52} r={14} n={5} />
    <Confetti pts={[[70, 100, "coral"], [360, 60, "blue"], [450, 180, "amber"], [90, 200, "mint"]]} />
    <Sparks x={350} y={110} />
  </Hero>
);

export const TeamBoardHero = ({ className }: P) => (
  <Hero title="Team planning board" className={className}>
    <Card x={130} y={36} w={250} h={156} r={8} />
    <path className="hx-o" d="M148 60h60M148 70h40" />
    <Sticky x={150} y={90} c="amber" r={-4} /><Sticky x={198} y={96} c="mint" r={3} /><Sticky x={250} y={88} c="coral" r={-2} /><Sticky x={300} y={96} c="blue" r={4} />
    <path className="hx-o hx-d" pathLength={1} d="M170 148C200 170 260 170 300 146M292 138l8 8-10 4" style={{ ...dl(4), stroke: "var(--coral)", strokeWidth: 2.4 }} />
    <path className="hx-o" d="M150 192v78M360 192v78" />
    <Person x={88} shirt="blue" armR={[40, -40]} />
    <Person x={424} shirt="coral" armL={[-40, -36]} />
    <Person x={256} shirt="mint" armR={[16, 30]} armL={[-16, 30]} />
    <Confetti pts={[[60, 80, "amber"], [440, 80, "mint"], [250, 210, "coral"]]} />
    <Sparks x={400} y={50} />
  </Hero>
);

export const SecurityHero = ({ className }: P) => (
  <Hero title="Account protected" className={className}>
    <path className="hx-o hx-spark" d="M168 70a100 100 0 0144 -36M312 34a100 100 0 0144 36" />
    <path className="hx-fill-blue-soft" d="M240 36l72 26v50c0 44-30 70-72 88-42-18-72-44-72-88V62z" transform="translate(8 8)" />
    <g className="hx-pin"><path className="hx-fill-coral" d="M240 36l72 26v50c0 44-30 70-72 88-42-18-72-44-72-88V62z" /><path {...D} d="M240 36l72 26v50c0 44-30 70-72 88-42-18-72-44-72-88V62z" />
      <Lock x={240} y={92} s={1.5} n={2} /></g>
    <path className="hx-o hx-lane" d="M152 190h-14M326 190h14" style={{ strokeDasharray: "3 4", animation: "hx-lane 1.2s linear infinite" }} />
    <Card x={60} y={150} w={80} h={56} r={6} n={2} /><path className="hx-fill-coral" d="M54 218h92l-8 12H62z" /><path {...D} d="M54 218h92l-8 12H62z" style={dl(3)} />
    <Tick x={100} y={178} r={11} n={3} />
    <Card x={340} y={128} w={56} h={106} r={10} n={2} />
    {[0, 1, 2].map((i) => <rect key={i} className="hx-fill-blue-soft" x={348 + i * 16} y={160} width={12} height={16} rx={3} />)}
    <path {...D} d="M350 196h36" style={dl(4)} />
    <Person x={440} shirt="amber" armL={[-34, -26]} />
    <Confetti pts={[[90, 90, "mint"], [430, 100, "coral"], [300, 40, "amber"]]} />
    <Sparks x={176} y={50} /><Sparks x={316} y={60} />
  </Hero>
);

export const SupportHero = ({ className }: P) => (
  <Hero title="Customer support" className={className}>
    <Card x={190} y={46} w={228} h={188} r={12} />
    <path {...D} d="M190 74h228" style={dl(1)} />
    <circle className="hx-fill-mint" cx={206} cy={60} r={4} />
    <path className="hx-fill-blue-soft" d="M208 92h92a8 8 0 018 8v14a8 8 0 01-8 8h-70l-12 10 2-10h-12a8 8 0 01-8-8v-14a8 8 0 018-8z" /><path {...D} d="M208 92h92a8 8 0 018 8v14a8 8 0 01-8 8h-70l-12 10 2-10h-12a8 8 0 01-8-8v-14a8 8 0 018-8z" style={dl(2)} />
    <path className="hx-o" d="M220 102h60M220 112h38" />
    <path className="hx-fill-coral" d="M390 140h-84a8 8 0 00-8 8v14a8 8 0 008 8h66l12 10-2-10h8a8 8 0 008-8v-14a8 8 0 00-8-8z" transform="translate(-10 0)" /><path {...D} d="M380 140h-84a8 8 0 00-8 8v14a8 8 0 008 8h66l12 10-2-10h8a8 8 0 008-8v-14a8 8 0 00-8-8z" style={dl(3)} />
    {[0, 1, 2].map((i) => <circle key={i} className="hx-fill-white hx-dotpulse" style={dl(i * 0.2)} cx={320 + i * 14} cy={155} r={3} />)}
    <rect className="hx-fill-white" x={208} y={190} width={190} height={28} rx={14} /><rect {...D} x={208} y={190} width={190} height={28} rx={14} style={dl(4)} /><path className="hx-o" d="M224 204h60" />
    <circle className="hx-fill-mint" cx={382} cy={204} r={9} /><path className="hx-o" d="M377 204l4 4 7-8" style={{ stroke: "#fff", strokeWidth: 2.4 }} />
    <Person x={110} shirt="blue" armR={[34, -22]} /><Headset x={110} />
    <g className="hx-pin"><circle className="hx-fill-coral" cx={156} cy={66} r={13} /><circle {...D} cx={156} cy={66} r={13} /><path className="hx-o" d="M156 60v7M156 72h.01" /></g>
    <Confetti pts={[[60, 90, "amber"], [440, 40, "mint"], [150, 230, "coral"]]} />
    <Sparks x={430} y={90} />
  </Hero>
);

export const LaunchHero = ({ className }: P) => (
  <Hero title="Get started" className={className}>
    <Card x={50} y={60} w={140} h={140} r={10} />
    {[0, 1, 2].map((i) => <g key={i}><circle className={i < 2 ? "hx-fill-mint" : "hx-fill-white"} cx={72} cy={92 + i * 36} r={9} /><circle {...D} cx={72} cy={92 + i * 36} r={9} style={dl(i)} />{i < 2 && <path {...D} d={`M67 ${92 + i * 36}l4 4 7-8`} style={dl(i + 1)} />}<path {...D} d={`M92 ${92 + i * 36}h70`} style={dl(i + 2)} /></g>)}
    <g className="hx-pin" transform="rotate(30 300 150)">
      <g className="hx-flame"><path className="hx-fill-amber" d="M288 210c0 24 12 44 12 44s12-20 12-44z" /><path {...D} d="M288 210c0 24 12 44 12 44s12-20 12-44" /></g>
      <path className="hx-fill-coral" d="M268 190l-26 32 32-10zM332 190l26 32-32-10z" /><path {...D} d="M268 190l-26 32 32-10M332 190l26 32-32-10" style={dl(1)} />
      <path className="hx-fill-white" d="M300 70c34 26 44 76 32 142h-64c-12-66-2-116 32-142z" /><path {...D} d="M300 70c34 26 44 76 32 142h-64c-12-66-2-116 32-142z" style={dl(2)} />
      <circle className="hx-fill-blue" cx={300} cy={128} r={16} /><circle {...D} cx={300} cy={128} r={16} style={dl(3)} />
    </g>
    <path className="hx-fill-white" d="M214 250a16 16 0 010-28 20 20 0 0138-6 16 16 0 0124 6 14 14 0 012 28z" /><path className="hx-o" d="M214 250a16 16 0 010-28 20 20 0 0138-6 16 16 0 0124 6 14 14 0 012 28z" />
    <Person x={430} shirt="coral" armL={[-24, -38]} />
    <Confetti pts={[[210, 60, "amber"], [380, 50, "mint"], [120, 230, "blue"], [250, 30, "coral"]]} />
    <Sparks x={230} y={44} /><Sparks x={400} y={120} />
  </Hero>
);

export const HERO_LIBRARY_2: { id: string; label: string; Component: ComponentType<P> }[] = [
  { id: "dashboard", label: "Dashboard", Component: DashboardHero },
  { id: "empty", label: "Empty state", Component: EmptyStateHero },
  { id: "attendance", label: "Attendance", Component: AttendanceHero },
  { id: "payroll", label: "Payroll", Component: PayrollHero },
  { id: "board", label: "Team board", Component: TeamBoardHero },
  { id: "security", label: "Security", Component: SecurityHero },
  { id: "support", label: "Support", Component: SupportHero },
  { id: "launch", label: "Get started", Component: LaunchHero },
];

export function HeroGallery2({ className }: P) {
  return (
    <div className={`hx-heroes ${className ?? ""}`}>
      {HERO_LIBRARY_2.map(({ id, label, Component }) => (
        <figure key={id} className="hx-fig"><Component /><figcaption>{label}</figcaption></figure>
      ))}
    </div>
  );
}
