import { D, dl, Sparks, Spot } from './Spots'
import { L } from './SpotLibrary'
import './hrms-motion.css'

type P = { className?: string }
const WHITE_PEN = { stroke: '#fff', strokeWidth: 2.4 } as const

export const AuditLogs = ({ className }: P) => (
  <Spot title="Audit logs" className={className}>
    <rect className="hx-fill-blue-soft" x={26} y={30} width={96} height={96} rx={6} />
    <rect className="hx-fill-white" x={20} y={24} width={96} height={96} rx={6} /><rect {...D} x={20} y={24} width={96} height={96} rx={6} />
    <rect className="hx-fill-blue" x={20} y={24} width={96} height={14} rx={6} /><L d="M20 38h96" n={1} />
    {[0, 1, 2, 3, 4].map((i) => {
      const cls = ["hx-fill-mint", "hx-fill-amber", "hx-fill-mint", "hx-fill-coral", "hx-fill-mint"][i];
      return (
        <g key={i}>
          <circle className={cls} cx={32} cy={52 + i * 13} r={3} />
          <path className="hx-o" d={`M42 ${52 + i * 13}h${[56, 44, 62, 38, 50][i]}`} style={{ stroke: "#94a3b8" }} />
        </g>
      );
    })}
    <circle className="hx-fill-white" cx={112} cy={102} r={20} fillOpacity={0.9} />
    <circle {...D} cx={112} cy={102} r={20} style={dl(3)} />
    <path className="hx-o hx-handle" d="M126 118l16 16" />
    <path className="hx-o" d="M103 100h18M103 108h12" style={{ stroke: "#3b82f6", strokeWidth: 2.4 }} />
    <Sparks x={138} y={40} />
  </Spot>
);

export const AccessControl = ({ className }: P) => (
  <Spot title="Access control" className={className}>
    <rect className="hx-fill-blue-soft" x={72} y={32} width={72} height={92} rx={6} />
    <rect className="hx-fill-white" x={66} y={26} width={72} height={92} rx={6} /><rect {...D} x={66} y={26} width={72} height={92} rx={6} />
    {[0, 1, 2].map((i) => {
      const on = i !== 1, y = 40 + i * 27;
      return (
        <g key={i}>
          <rect className={on ? "hx-fill-mint" : "hx-fill-white"} x={74} y={y} width={26} height={14} rx={7} /><rect {...D} x={74} y={y} width={26} height={14} rx={7} style={dl(1 + i)} />
          <circle className="hx-fill-white" cx={on ? 93 : 81} cy={y + 7} r={4.6} /><circle className="hx-o" cx={on ? 93 : 81} cy={y + 7} r={4.6} />
          <path className="hx-o" d={`M108 ${y + 7}h22`} style={{ stroke: "#94a3b8" }} />
        </g>
      );
    })}
    <g className="hx-arrow">
      <circle className="hx-fill-amber" cx={30} cy={100} r={15} /><circle {...D} cx={30} cy={100} r={15} style={dl(4)} />
      <circle className="hx-fill-white" cx={30} cy={100} r={5} />
      <path className="hx-fill-amber" d="M40 90l26-26 6 6-6 6 6 6-6 6-6-6-14 14z" /><L d="M40 90l26-26 6 6-6 6 6 6-6 6-6-6-14 14" n={4} />
    </g>
    <Sparks x={36} y={52} />
  </Spot>
);

export const IncidentAlert = ({ className }: P) => (
  <Spot title="Incident alert" className={className}>
    <g className="hx-o hx-dotpulse"><path d="M80 32V18M52 44l-9-9M108 44l9-9M34 70H22M126 70h12" /></g>
    <path className="hx-fill-coral-soft" d="M58 98V80a24 24 0 0 1 48 0v18z" transform="translate(4 4)" />
    <path className="hx-fill-coral" d="M54 94V76a26 26 0 0 1 52 0v18z" /><L d="M54 94V76a26 26 0 0 1 52 0v18z" />
    <path className="hx-o" d="M66 60a16 16 0 0 1 10-8" style={{ stroke: "#fff", strokeWidth: 3 }} />
    <path className="hx-o" d="M80 66v14" style={WHITE_PEN} /><circle className="hx-fill-white" cx={80} cy={87} r={2.6} />
    <rect className="hx-fill-blue" x={46} y={94} width={68} height={14} rx={4} /><rect {...D} x={46} y={94} width={68} height={14} rx={4} style={dl(1)} />
    <rect className="hx-fill-dark" x={38} y={108} width={84} height={12} rx={4} /><rect {...D} x={38} y={108} width={84} height={12} rx={4} style={dl(2)} />
    <circle className="hx-fill-amber hx-dotpulse" cx={60} cy={101} r={2.4} /><circle className="hx-fill-mint hx-dotpulse" style={dl(2)} cx={100} cy={101} r={2.4} />
    <Sparks x={140} y={40} />
  </Spot>
);
