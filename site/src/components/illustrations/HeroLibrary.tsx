import { useId, type ComponentType, type ReactNode } from "react";
import { D, dl, Sparks } from "./Spots";
import "./hrms-motion.css";

/* Wide hero scenes for auth and status pages. viewBox 480×320. */
type P = { className?: string };
type V = [number, number];
export const COL: Record<string, string> = { coral: "#f08a77", blue: "#3b82f6", mint: "#34d399", amber: "#fbbf24" };
export const GY = 270;

export function Hero({ title, children, className }: { title: string; children: ReactNode; className?: string }) {
  const uid = useId();
  return (
    <svg className={`hx-svg hx-spot hx-wide hx-hero ${className ?? ""}`} viewBox="0 0 480 320" role="img" aria-labelledby={uid}>
      <title id={uid}>{title}</title>
      <g aria-hidden="true">
        <ellipse className="hx-fill-blue-soft" cx={240} cy={176} rx={196} ry={116} />
        <circle className="hx-fill-coral-soft" cx={64} cy={64} r={22} /><circle className="hx-fill-amber" cx={432} cy={52} r={8} />
        <path className="hx-o hx-d" pathLength={1} d="M24 270H456" style={dl(0)} />
        <Plant x={40} /><Plant x={438} s={0.85} />
      </g>
      <g className="hx-float">{children}</g>
    </svg>
  );
}

const Plant = ({ x, s = 1 }: { x: number; s?: number }) => (
  <g transform={`translate(${x} ${GY}) scale(${s})`}>
    <path className="hx-fill-coral" d="M-12 0l-4-24h32l-4 24z" /><path className="hx-o" d="M-12 0l-4-24h32l-4 24z" />
    <path className="hx-fill-mint" d="M0-24c-18-6-22-26-14-40 14 6 18 26 14 40zM0-24c18-6 22-26 14-40-14 6-18 26-14 40z" /><path className="hx-o" d="M0-24c-18-6-22-26-14-40 14 6 18 26 14 40zM0-24c18-6 22-26 14-40-14 6-18 26-14 40z" />
  </g>
);

export function Person({ x, shirt = "coral", hat = false, armL = [-8, 38], armR = [8, 38], hair = true }: { x: number; shirt?: string; hat?: boolean; armL?: V; armR?: V; hair?: boolean }) {
  const sy = GY - 90, c = COL[shirt];
  const arm = (sx: number, [dx, dy]: V) => (
    <g>
      <path className="hx-o" d={`M${sx} ${sy}L${sx + dx} ${sy + dy}`} style={{ strokeWidth: 11 }} />
      <path d={`M${sx} ${sy}L${sx + dx} ${sy + dy}`} style={{ stroke: c, strokeWidth: 8, strokeLinecap: "round", fill: "none" }} />
      <circle className="hx-fill-skin hx-o" cx={sx + dx} cy={sy + dy} r={4.5} />
    </g>
  );
  return (
    <g>
      <rect className="hx-fill-denim hx-o" x={x - 14} y={GY - 46} width={12} height={46} rx={4} /><rect className="hx-fill-denim hx-o" x={x + 2} y={GY - 46} width={12} height={46} rx={4} />
      <rect className={`hx-fill-${shirt} hx-o`} x={x - 17} y={GY - 98} width={34} height={56} rx={13} />
      {arm(x - 13, armL)}{arm(x + 13, armR)}
      <circle className="hx-fill-skin hx-o" cx={x} cy={GY - 118} r={14} />
      {hat
        ? <g><path className="hx-fill-amber hx-o" d={`M${x - 16} ${GY - 120}a16 16 0 0132 0z`} /><rect className="hx-fill-amber hx-o" x={x - 19} y={GY - 121} width={38} height={4} rx={2} /></g>
        : hair && <path className="hx-fill-hair" d={`M${x - 14} ${GY - 120}a14 14 0 0128 0c-6-5-22-5-28 0z`} />}
      <circle className="hx-fill-hair" cx={x - 5} cy={GY - 116} r={1.4} /><circle className="hx-fill-hair" cx={x + 5} cy={GY - 116} r={1.4} />
      <path className="hx-o" d={`M${x - 4} ${GY - 110}q4 4 8 0`} />
    </g>
  );
}

export const Confetti = ({ pts }: { pts: [number, number, string][] }) => (
  <g aria-hidden="true">
    {pts.map(([x, y, c], i) => <rect key={i} className={`hx-fill-${c} hx-fall`} style={dl(i)} x={x} y={y} width={7} height={4} rx={1} transform={`rotate(${i * 37} ${x} ${y})`} />)}
  </g>
);
export const Card = ({ x, y, w, h, r = 14, n = 0 }: { x: number; y: number; w: number; h: number; r?: number; n?: number }) => (
  <g><rect className="hx-fill-blue-soft" x={x + 8} y={y + 8} width={w} height={h} rx={r} /><rect className="hx-fill-white" x={x} y={y} width={w} height={h} rx={r} /><rect {...D} x={x} y={y} width={w} height={h} rx={r} style={dl(n)} /></g>
);
export const Field = ({ x, y, w, n = 0, dots = false }: { x: number; y: number; w: number; n?: number; dots?: boolean }) => (
  <g><rect className="hx-fill-blue-soft" x={x} y={y} width={w} height={22} rx={11} /><rect {...D} x={x} y={y} width={w} height={22} rx={11} style={dl(n)} />
    {dots ? [0, 1, 2, 3].map((i) => <circle key={i} className="hx-fill-blue hx-dotpulse" style={dl(i * 0.2)} cx={x + 16 + i * 10} cy={y + 11} r={2.4} />) : <path className="hx-o" d={`M${x + 14} ${y + 11}h${w * 0.4}`} />}
  </g>
);
export const Button = ({ x, y, w, c = "mint", n = 0 }: { x: number; y: number; w: number; c?: string; n?: number }) => (
  <g><rect className={`hx-fill-${c}`} x={x} y={y} width={w} height={26} rx={13} /><rect {...D} x={x} y={y} width={w} height={26} rx={13} style={dl(n)} /><path className="hx-o" d={`M${x + w / 2 - 14} ${y + 13}h28`} style={{ stroke: "#fff", strokeWidth: 3 }} /></g>
);
export const Tick = ({ x, y, r = 11, n = 0 }: { x: number; y: number; r?: number; n?: number }) => (
  <g><circle className="hx-fill-mint hx-badge-pop" cx={x} cy={y} r={r} /><circle {...D} cx={x} cy={y} r={r} style={dl(n)} /><path {...D} d={`M${x - r * 0.45} ${y}l${r * 0.35} ${r * 0.4} ${r * 0.6}-${r * 0.8}`} style={dl(n + 1)} /></g>
);
export const Lock = ({ x, y, s = 1, n = 0 }: { x: number; y: number; s?: number; n?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path {...D} d="M-10 0v-8a10 10 0 0120 0v8" style={dl(n)} />
    <rect className="hx-fill-coral" x={-16} y={0} width={32} height={26} rx={5} /><rect {...D} x={-16} y={0} width={32} height={26} rx={5} style={dl(n + 1)} />
    <circle className="hx-fill-white" cx={0} cy={11} r={3.5} /><path className="hx-o" d="M0 14v5" />
  </g>
);
export const Key = ({ x, y, rot = 0 }: { x: number; y: number; rot?: number }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <circle className="hx-fill-amber" cx={0} cy={0} r={10} /><circle {...D} cx={0} cy={0} r={10} /><circle className="hx-fill-white" cx={0} cy={0} r={3.5} />
    <path {...D} d="M10 0H46M36 0v9M44 0v7" style={dl(1)} />
  </g>
);

export const LoginHero = ({ className }: P) => (
  <Hero title="Sign in to your account" className={className}>
    <Card x={262} y={50} w={172} h={196} />
    <circle className="hx-fill-coral" cx={348} cy={96} r={20} /><circle {...D} cx={348} cy={96} r={20} style={dl(1)} /><path {...D} d="M330 134c0-14 36-14 36 0" style={dl(1)} />
    <Field x={282} y={142} w={132} n={2} /><Field x={282} y={172} w={132} n={3} dots />
    <Button x={282} y={206} w={132} n={4} />
    <Tick x={434} y={56} r={13} n={5} />
    <Person x={150} shirt="blue" armR={[40, -16]} />
    <g className="hx-arrow"><Key x={206} y={166} rot={-6} /></g>
    <g className="hx-pin"><Lock x={218} y={92} s={1.1} n={3} /></g>
    <Confetti pts={[[110, 70, "amber"], [300, 34, "coral"], [90, 130, "mint"], [452, 150, "blue"]]} />
    <Sparks x={190} y={56} /><Sparks x={460} y={110} />
  </Hero>
);

export const RegisterHero = ({ className }: P) => (
  <Hero title="Create your account" className={className}>
    {[0, 1, 2].map((i) => <g key={i}><circle className={i < 2 ? "hx-fill-mint" : "hx-fill-white"} cx={316 + i * 34} cy={44} r={8} /><circle {...D} cx={316 + i * 34} cy={44} r={8} style={dl(i)} /></g>)}
    <path {...D} d="M324 44h18M358 44h18" style={dl(1)} />
    <Card x={250} y={66} w={190} h={184} n={1} />
    <Field x={270} y={86} w={150} n={2} /><Field x={270} y={116} w={150} n={3} /><Field x={270} y={146} w={150} n={4} dots />
    <Button x={270} y={186} w={150} c="coral" n={5} />
    <path {...D} d="M270 228h60" style={dl(6)} />
    <Card x={50} y={66} w={96} h={68} r={10} n={2} />
    <path {...D} d="M64 84h50M64 96h40" style={dl(3)} /><Tick x={124} y={112} r={9} n={4} />
    <Person x={170} shirt="mint" armR={[44, -26]} />
    <path className="hx-o hx-pen" d="M214 150l22-12" style={{ stroke: "var(--coral)", strokeWidth: 4 }} />
    <g className="hx-pin"><rect className="hx-fill-white" x={384} y={20} width={44} height={30} rx={4} transform="translate(30 6)" /><path className="hx-o" d="M414 26l22 16 22-16M414 26h44v30h-44z" /></g>
    <Confetti pts={[[100, 170, "coral"], [226, 56, "blue"], [460, 200, "amber"], [60, 220, "mint"]]} />
    <Sparks x={238} y={36} />
  </Hero>
);

export const ForgotPasswordHero = ({ className }: P) => (
  <Hero title="Reset your password" className={className}>
    <circle className="hx-fill-white hx-o" cx={72} cy={96} r={6} /><circle className="hx-fill-white hx-o" cx={90} cy={78} r={9} />
    <path className="hx-fill-white" d="M70 68a16 16 0 0120-10 20 20 0 0138 6 16 16 0 01-4 30H88a14 14 0 01-18-26z" transform="translate(30 -20)" /><path {...D} d="M100 48a16 16 0 0120-10 20 20 0 0138 6 16 16 0 01-4 30h-36a14 14 0 01-18-26z" style={dl(1)} />
    <path {...D} d="M132 52c0-10 16-10 16 0 0 8-10 8-10 18M138 82h.01" style={{ ...dl(2), strokeWidth: 3 }} />
    <Person x={110} shirt="amber" armR={[22, -40]} />
    <g className="hx-pin"><Key x={290} y={76} rot={-20} /></g>
    <Card x={230} y={118} w={170} h={118} r={10} n={1} />
    <path {...D} d="M230 124l85 60 85-60" style={dl(2)} />
    <rect className="hx-fill-amber" x={0} y={0} width={0} height={0} />
    <Lock x={420} y={90} s={1.1} n={3} />
    <Tick x={384} y={236} r={14} n={4} />
    <Confetti pts={[[210, 60, "coral"], [440, 160, "blue"], [60, 200, "mint"]]} />
    <Sparks x={340} y={50} /><Sparks x={190} y={110} />
  </Hero>
);

export const OtpVerifyHero = ({ className }: P) => (
  <Hero title="Verify your one-time code" className={className}>
    <Card x={196} y={36} w={108} h={206} r={16} />
    <path {...D} d="M232 48h36" style={dl(1)} />
    <text x={250} y={96} textAnchor="middle" className="hx-sub" style={{ fontSize: 11 }}>{""}</text>
    {[0, 1, 2, 3].map((i) => <g key={i}><rect className="hx-fill-blue-soft" x={208 + i * 24} y={112} width={20} height={28} rx={5} /><rect {...D} x={208 + i * 24} y={112} width={20} height={28} rx={5} style={dl(i + 1)} /><circle className="hx-fill-blue hx-dotpulse" style={dl(i * 0.25)} cx={218 + i * 24} cy={126} r={2.6} /></g>)}
    <Button x={212} y={162} w={76} n={5} />
    <path {...D} d="M216 208h68M226 220h48" style={dl(6)} />
    <g className="hx-pin"><path className="hx-fill-coral" d="M360 70l36 12v28c0 24-16 38-36 46-20-8-36-22-36-46V82z" transform="translate(0 0)" /><path {...D} d="M360 70l36 12v28c0 24-16 38-36 46-20-8-36-22-36-46V82z" style={dl(2)} /><path {...D} d="M344 112l12 12 22-26" style={{ ...dl(4), stroke: "#fff", strokeWidth: 4 }} /></g>
    <path className="hx-fill-white" d="M70 78h82a10 10 0 0110 10v28a10 10 0 01-10 10h-50l-16 14 2-14h-18a10 10 0 01-10-10V88a10 10 0 0110-10z" transform="translate(-4 0)" /><path {...D} d="M66 78h82a10 10 0 0110 10v28a10 10 0 01-10 10h-50l-16 14 2-14h-18a10 10 0 01-10-10V88a10 10 0 0110-10z" style={dl(3)} />
    {[0, 1, 2, 3].map((i) => <circle key={i} className="hx-fill-coral hx-dotpulse" style={dl(i * 0.2)} cx={86 + i * 16} cy={102} r={3.4} />)}
    <Person x={394} shirt="mint" armL={[-34, -34]} />
    <Confetti pts={[[150, 150, "amber"], [430, 70, "coral"], [60, 140, "blue"], [330, 40, "mint"]]} />
    <Sparks x={170} y={60} /><Sparks x={440} y={200} />
  </Hero>
);

export const WelcomeHero = ({ className }: P) => (
  <Hero title="Welcome aboard" className={className}>
    <path {...D} d="M30 40C140 90 340 90 450 40" />
    {[[60, 52, "coral"], [110, 67, "blue"], [160, 77, "amber"], [210, 82, "mint"], [270, 82, "coral"], [320, 77, "blue"], [370, 67, "amber"], [420, 52, "mint"]].map(([x, y, c], i) => (
      <path key={i} className={`hx-fill-${c} hx-o hx-flag`} style={dl(i * 0.5)} d={`M${(x as number) - 10} ${y}l20 0-10 24z`} />
    ))}
    <Person x={170} shirt="coral" armL={[-20, -34]} armR={[16, 30]} />
    <Person x={240} shirt="blue" armL={[-18, -36]} armR={[18, -36]} />
    <Person x={310} shirt="mint" armR={[20, -34]} armL={[-16, 30]} />
    {[[96, "coral"], [388, "amber"]].map(([x, c], i) => (
      <g key={i} className="hx-float"><ellipse className={`hx-fill-${c}`} cx={x as number} cy={160} rx={18} ry={22} /><ellipse {...D} cx={x as number} cy={160} rx={18} ry={22} /><path className="hx-o" d={`M${x} 182c-4 20 6 40 0 70`} /></g>
    ))}
    <Confetti pts={[[130, 110, "amber"], [350, 120, "coral"], [200, 130, "blue"], [280, 118, "mint"], [440, 130, "blue"], [50, 150, "mint"]]} />
    <Sparks x={140} y={150} /><Sparks x={340} y={160} />
  </Hero>
);

export const NotFoundHero = ({ className }: P) => (
  <Hero title="Page not found" className={className}>
    {[[106, 0], [314, 0]].map(([x], i) => (
      <path key={i} className="hx-o hx-d hx-digit" pathLength={1} d={`M${x + 56} 60L${x} 130H${x + 84}M${x + 56} 90V154`} style={{ ...dl(i + 1), stroke: "var(--blue)", strokeWidth: 14 }} />
    ))}
    <ellipse className="hx-o hx-d hx-digit" pathLength={1} cx={240} cy={108} rx={34} ry={50} style={{ ...dl(2), stroke: "var(--coral)", strokeWidth: 14 }} />
    <path className="hx-o hx-d" pathLength={1} d="M30 236C80 236 90 262 140 252" style={{ ...dl(3), strokeWidth: 3 }} />
    <rect className="hx-fill-blue" x={140} y={242} width={28} height={20} rx={4} /><rect {...D} x={140} y={242} width={28} height={20} rx={4} style={dl(4)} /><path className="hx-o" d="M168 248h8M168 256h8" />
    <rect className="hx-fill-coral" x={196} y={238} width={30} height={28} rx={5} /><rect {...D} x={196} y={238} width={30} height={28} rx={5} style={dl(4)} /><circle className="hx-fill-white" cx={206} cy={246} r={2} /><circle className="hx-fill-white" cx={206} cy={258} r={2} />
    <path className="hx-fill-amber hx-badge-pop" d="M184 214l-8 16h7l-3 12 12-16h-8z" /><path {...D} d="M184 214l-8 16h7l-3 12 12-16h-8z" style={dl(5)} />
    <Person x={388} shirt="amber" armR={[-30, -22]} />
    <g className="hx-arrow"><circle className="hx-fill-blue-soft" cx={356} cy={170} r={18} /><circle {...D} cx={356} cy={170} r={18} style={dl(5)} /><path {...D} d="M369 183l14 14" style={{ ...dl(5), strokeWidth: 4 }} /></g>
    <Confetti pts={[[70, 70, "amber"], [440, 100, "coral"], [60, 170, "mint"], [300, 40, "blue"]]} />
    <Sparks x={190} y={60} /><Sparks x={440} y={220} />
  </Hero>
);

const Gear = ({ cx, cy, r, c, rev = false, slow = false }: { cx: number; cy: number; r: number; c: string; rev?: boolean; slow?: boolean }) => {
  const n = Math.max(8, Math.round(r / 4.2)), tw = r * 0.34, th = r * 0.2;
  return (
    <g className={`hx-spin ${rev ? "hx-rev" : ""} ${slow ? "hx-slow" : ""}`} style={{ transformOrigin: `${cx}px ${cy}px`, transformBox: "view-box" }}>
      {Array.from({ length: n }, (_, i) => (
        <rect key={i} className={`hx-fill-${c} hx-o`} x={cx - tw / 2} y={cy - r - th + 1.5} width={tw} height={th} rx={2} transform={`rotate(${(i * 360) / n} ${cx} ${cy})`} />
      ))}
      <circle className={`hx-fill-${c}`} cx={cx} cy={cy} r={r} /><circle {...D} cx={cx} cy={cy} r={r} />
      <circle className="hx-fill-white" cx={cx} cy={cy} r={r * 0.38} /><circle className="hx-o" cx={cx} cy={cy} r={r * 0.38} />
    </g>
  );
};

export const MaintenanceHero = ({ className }: P) => (
  <Hero title="Scheduled maintenance" className={className}>
    <Gear cx={190} cy={150} r={50} c="coral" />
    <Gear cx={282} cy={96} r={30} c="blue" rev />
    <Gear cx={300} cy={190} r={22} c="amber" slow />
    <g transform="rotate(35 120 220)"><rect className="hx-fill-mint" x={110} y={140} width={14} height={82} rx={7} /><rect {...D} x={110} y={140} width={14} height={82} rx={7} /><circle className="hx-fill-mint" cx={117} cy={140} r={16} /><circle {...D} cx={117} cy={140} r={16} /><rect className="hx-fill-blue-soft" x={112} y={118} width={10} height={20} /></g>
    <g><path className="hx-fill-coral" d="M360 270l12-50h20l12 50z" /><path {...D} d="M360 270l12-50h20l12 50zM366 248h32" /><rect className="hx-fill-white" x={354} y={266} width={56} height={6} rx={2} /></g>
    <rect className="hx-fill-white" x={150} y={236} width={150} height={14} rx={7} /><rect {...D} x={150} y={236} width={150} height={14} rx={7} /><rect className="hx-fill-mint hx-prog" x={152} y={238} width={90} height={10} rx={5} />
    <Person x={430} shirt="blue" hat armL={[-26, -10]} />
    <Confetti pts={[[70, 100, "amber"], [360, 70, "coral"], [100, 180, "mint"]]} />
    <Sparks x={230} y={46} /><Sparks x={90} y={140} />
  </Hero>
);

export const SuccessHero = ({ className }: P) => (
  <Hero title="All done" className={className}>
    <path className="hx-fill-amber" d="M200 70h80v40c0 28-18 44-40 44s-40-16-40-44z" /><path {...D} d="M200 70h80v40c0 28-18 44-40 44s-40-16-40-44z" />
    <path {...D} d="M200 82c-28 0-28 36 0 40M280 82c28 0 28 36 0 40" style={dl(1)} />
    <rect className="hx-fill-coral" x={230} y={154} width={20} height={32} /><rect {...D} x={230} y={154} width={20} height={32} style={dl(2)} />
    <rect className="hx-fill-blue" x={206} y={186} width={68} height={18} rx={4} /><rect {...D} x={206} y={186} width={68} height={18} rx={4} style={dl(3)} />
    <path className="hx-fill-white" d="M240 84l6 13 14 2-10 10 3 14-13-7-13 7 3-14-10-10 14-2z" /><path {...D} d="M240 84l6 13 14 2-10 10 3 14-13-7-13 7 3-14-10-10 14-2z" style={dl(4)} />
    <Tick x={300} y={64} r={14} n={5} />
    <Person x={120} shirt="coral" armL={[-26, -36]} armR={[26, -36]} />
    <Person x={360} shirt="mint" armL={[-26, -36]} armR={[26, -36]} />
    <Confetti pts={[[150, 40, "amber"], [190, 30, "blue"], [250, 24, "coral"], [330, 36, "mint"], [410, 56, "amber"], [80, 80, "blue"], [300, 120, "coral"], [180, 130, "mint"]]} />
    <Sparks x={210} y={52} /><Sparks x={290} y={140} />
  </Hero>
);

export const HERO_LIBRARY: { id: string; label: string; Component: ComponentType<P> }[] = [
  { id: "login", label: "Login", Component: LoginHero },
  { id: "register", label: "Registration", Component: RegisterHero },
  { id: "forgot", label: "Forgot password", Component: ForgotPasswordHero },
  { id: "otp", label: "OTP / verify", Component: OtpVerifyHero },
  { id: "welcome", label: "Welcome / onboarding", Component: WelcomeHero },
  { id: "404", label: "404 not found", Component: NotFoundHero },
  { id: "maintenance", label: "Maintenance", Component: MaintenanceHero },
  { id: "success", label: "Success", Component: SuccessHero },
];

export function HeroGallery({ className }: P) {
  return (
    <div className={`hx-heroes ${className ?? ""}`}>
      {HERO_LIBRARY.map(({ id, label, Component }) => (
        <figure key={id} className="hx-fig"><Component /><figcaption>{label}</figcaption></figure>
      ))}
    </div>
  );
}
