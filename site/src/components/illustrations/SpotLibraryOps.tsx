import { D, dl, Sparks, Spot } from './Spots'
import { Soft, L } from './SpotLibrary'
import './hrms-motion.css'

type P = { className?: string }
const GREY = { stroke: '#94a3b8' } as const

export const QuotationPricing = ({ className }: P) => (
  <Spot title="Quotation" className={className}>
    <Soft d="M26 20h76a4 4 0 014 4v100a4 4 0 01-4 4H26a4 4 0 01-4-4V24a4 4 0 014-4z" />
    <rect className="hx-fill-white" x={20} y={14} width={76} height={108} rx={4} /><rect {...D} x={20} y={14} width={76} height={108} rx={4} />
    <rect className="hx-fill-amber" x={28} y={22} width={38} height={9} rx={2} />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <path className="hx-o" d={`M28 ${46 + i * 14}h34`} style={GREY} />
        <rect className="hx-fill-blue-soft" x={68} y={41 + i * 14} width={20} height={9} rx={2} />
      </g>
    ))}
    <L d="M28 92h60" n={2} />
    <rect className="hx-fill-mint" x={58} y={98} width={30} height={12} rx={3} /><rect {...D} x={58} y={98} width={30} height={12} rx={3} style={dl(2)} />
    <path className="hx-o hx-pen" d="M28 108q5-8 9 0t7-3" style={{ stroke: "#3b82f6", strokeWidth: 2 }} />
    <g className="hx-swing">
      <path className="hx-fill-coral" d="M112 36l22 22-40 44-20 4 4-20z" /><L d="M112 36l22 22-40 44-20 4 4-20zM104 44l22 22" n={3} />
    </g>
    <Sparks x={138} y={96} />
  </Spot>
);

export const ContractRenewal = ({ className }: P) => (
  <Spot title="Contract and renewal" className={className}>
    <Soft d="M28 20h64a4 4 0 014 4v96a4 4 0 01-4 4H28a4 4 0 01-4-4V24a4 4 0 014-4z" />
    <rect className="hx-fill-white" x={22} y={14} width={68} height={104} rx={4} /><rect {...D} x={22} y={14} width={68} height={104} rx={4} />
    <rect className="hx-fill-blue" x={30} y={22} width={30} height={9} rx={2} />
    <L d="M30 42h52M30 52h46M30 62h50M30 72h34" n={1} />
    <path className="hx-o hx-pen" d="M30 98q6-10 10 0t8-4 10 3" style={{ stroke: "#3b82f6", strokeWidth: 2.2 }} />
    <circle className="hx-fill-amber" cx={78} cy={104} r={11} /><circle {...D} cx={78} cy={104} r={11} style={dl(2)} />
    <path className="hx-fill-amber" d="M72 112l-3 14 9-5 9 5-3-14z" /><L d="M72 112l-3 14 9-5 9 5-3-14" n={2} />
    <g className="hx-spin">
      <path className="hx-o" d="M112 56a24 24 0 1 1-24 24" style={{ stroke: "#3b82f6", strokeWidth: 3.4 }} />
      <path className="hx-fill-blue" d="M104 46l16 10-16 10z" />
    </g>
    <circle className="hx-fill-white" cx={112} cy={80} r={14} /><circle {...D} cx={112} cy={80} r={14} style={dl(3)} />
    <L d="M112 72v8l6 4" n={4} />
    <Sparks x={134} y={112} />
  </Spot>
);

export const DealPipeline = ({ className }: P) => (
  <Spot title="Deal pipeline" className={className}>
    <rect className="hx-fill-blue-soft" x={18} y={22} width={130} height={100} rx={5} />
    <rect className="hx-fill-white" x={12} y={16} width={130} height={100} rx={5} /><rect {...D} x={12} y={16} width={130} height={100} rx={5} />
    <L d="M55 16v100M98 16v100" n={0} />
    {[[12, "hx-fill-blue"], [55, "hx-fill-amber"], [98, "hx-fill-mint"]].map(([x, c], i) => (
      <rect key={i} className={c as string} x={(x as number) + 5} y={22} width={33} height={9} rx={2} />
    ))}
    {[[17, 38], [17, 62], [60, 38], [103, 38]].map(([x, y], i) => (
      <g key={i}>
        <rect className="hx-fill-white" x={x} y={y} width={33} height={20} rx={3} /><rect {...D} x={x} y={y} width={33} height={20} rx={3} style={dl(i)} />
        <path className="hx-o" d={`M${x + 5} ${y + 7}h18M${x + 5} ${y + 13}h12`} style={GREY} />
      </g>
    ))}
    <g className="hx-plug">
      <rect className="hx-fill-coral" x={60} y={66} width={33} height={20} rx={3} /><rect {...D} x={60} y={66} width={33} height={20} rx={3} style={dl(4)} />
      <path className="hx-o" d="M65 73h18M65 79h12" style={{ stroke: "#fff", strokeWidth: 1.6 }} />
    </g>
    <L d="M42 96h50M84 90l8 6-8 6" n={5} />
    <Sparks x={140} y={128} />
  </Spot>
);

export const OnboardingChecklist = ({ className }: P) => (
  <Spot title="Onboarding checklist" className={className}>
    <rect className="hx-fill-blue-soft" x={34} y={26} width={76} height={100} rx={6} />
    <rect className="hx-fill-white" x={28} y={20} width={76} height={100} rx={6} /><rect {...D} x={28} y={20} width={76} height={100} rx={6} />
    <rect className="hx-fill-blue" x={46} y={14} width={40} height={12} rx={3} /><rect {...D} x={46} y={14} width={40} height={12} rx={3} style={dl(1)} />
    {[0, 1, 2].map((i) => (
      <g key={i}>
        <rect {...D} x={38} y={40 + i * 24} width={12} height={12} rx={2} style={dl(2 + i)} />
        {i < 2 && <path className="hx-o hx-pen" d={`M41 ${46 + i * 24}l3 3 6-7`} />}
        <L d={`M58 ${46 + i * 24}h34`} n={3 + i} />
      </g>
    ))}
    <rect className="hx-fill-blue" x={92} y={84} width={40} height={24} rx={3} /><rect {...D} x={92} y={84} width={40} height={24} rx={3} style={dl(4)} />
    <rect className="hx-fill-white" x={98} y={89} width={28} height={14} rx={2} />
    <path className="hx-fill-amber" d="M82 104h60v36H82z" /><L d="M82 104h60v36H82zM82 104l-8-10M142 104l8-10M112 104v14" n={5} />
    <Sparks x={140} y={60} />
  </Spot>
);
