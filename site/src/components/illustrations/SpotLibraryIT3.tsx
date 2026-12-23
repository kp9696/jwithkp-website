import { D, dl, Sparks, Spot } from './Spots'
import { L } from './SpotLibrary'
import './hrms-motion.css'

type P = { className?: string }
const WHITE_PEN = { stroke: '#fff', strokeWidth: 2.4 } as const
const CLOUD_D = 'M150 216 C88 216 70 144 128 130 C120 78 196 52 238 92 C262 62 334 64 348 120 C420 112 454 216 382 216 Z'

const CloudShape = ({ cx, cy, s, cls = 'hx-fill-white' }: { cx: number; cy: number; s: number; cls?: string }) => {
  const tx = cx - 262 * s
  const ty = cy - 141 * s
  return (
    <g>
      <path className="hx-fill-blue-soft" d={CLOUD_D} transform={`translate(${tx + 4} ${ty + 4}) scale(${s})`} />
      <path className={cls} d={CLOUD_D} transform={`translate(${tx} ${ty}) scale(${s})`} />
      <path className="hx-o" d={CLOUD_D} transform={`translate(${tx} ${ty}) scale(${s})`} vectorEffect="non-scaling-stroke" />
    </g>
  )
}

export const CloudStorage = ({ className }: P) => (
  <Spot title="Cloud storage" className={className}>
    <CloudShape cx={80} cy={30} s={0.3} />
    <g className="hx-fall">
      <rect className="hx-fill-white" x={60} y={54} width={16} height={20} rx={2} /><rect {...D} x={60} y={54} width={16} height={20} rx={2} style={dl(2)} />
      <L d="M64 61h8M64 67h6" n={3} />
    </g>
    <g className="hx-fall" style={dl(5)}>
      <rect className="hx-fill-amber" x={86} y={48} width={16} height={20} rx={2} /><rect {...D} x={86} y={48} width={16} height={20} rx={2} style={dl(3)} />
      <L d="M90 55h8M90 61h6" n={4} />
    </g>
    <path className="hx-fill-blue-soft" d="M54 86l6 44a24 7 0 0 0 48 0l6-44z" transform="translate(4 4)" />
    <path className="hx-fill-blue" d="M50 82l6 44a24 7 0 0 0 48 0l6-44z" />
    <path {...D} d="M50 82l6 44a24 7 0 0 0 48 0l6-44M60 100c12 6 28 6 40 0" style={dl(1)} />
    <ellipse className="hx-fill-white" cx={80} cy={82} rx={30} ry={8} /><ellipse {...D} cx={80} cy={82} rx={30} ry={8} style={dl(1)} />
    <Sparks x={136} y={44} />
  </Spot>
)

export const LoadBalancer = ({ className }: P) => (
  <Spot title="Load balancer" className={className}>
    <circle className="hx-fill-mint" cx={22} cy={80} r={11} /><circle {...D} cx={22} cy={80} r={11} />
    <path className="hx-o" d="M17 82q5-12 10 0" /><circle className="hx-fill-white" cx={22} cy={75} r={3} />
    <L d="M33 80h19M80 80h12M92 41v78M92 41h20M92 80h20M92 119h20" n={1} />
    <rect className="hx-fill-blue-soft" x={56} y={70} width={28} height={28} rx={6} />
    <rect className="hx-fill-coral" x={52} y={66} width={28} height={28} rx={6} /><rect {...D} x={52} y={66} width={28} height={28} rx={6} style={dl(1)} />
    <path className="hx-o" d="M59 80h8l6-8M67 80l6 8M71 70l3 2-3 3M71 85l3 3-3 2" style={WHITE_PEN} />
    {[30, 69, 108].map((y, i) => (
      <g key={y}>
        <rect className="hx-fill-blue" x={112} y={y} width={36} height={22} rx={4} /><rect {...D} x={112} y={y} width={36} height={22} rx={4} style={dl(2 + i)} />
        <circle className="hx-fill-mint hx-dotpulse" style={dl(i)} cx={121} cy={y + 11} r={2.8} />
        <path className="hx-o" d={`M128 ${y + 11}h14`} style={{ stroke: '#fff', strokeWidth: 2 }} />
      </g>
    ))}
    <Sparks x={30} y={44} />
  </Spot>
)

export const K8sCluster = ({ className }: P) => (
  <Spot title="Kubernetes cluster" className={className}>
    <path className="hx-fill-blue-soft" d="M80 34l40 23v46l-40 23-40-23V57z" transform="translate(5 5)" />
    <path className="hx-fill-blue" d="M80 34l40 23v46l-40 23-40-23V57z" /><L d="M80 34l40 23v46l-40 23-40-23V57z" />
    <g className="hx-spin">
      {Array.from({ length: 7 }, (_, i) => {
        const a = (i * 2 * Math.PI) / 7 - Math.PI / 2
        const x1 = 80 + Math.cos(a) * 14
        const y1 = 80 + Math.sin(a) * 14
        const x2 = 80 + Math.cos(a) * 28
        const y2 = 80 + Math.sin(a) * 28
        return (
          <g key={i}>
            <path className="hx-o" d={`M${x1} ${y1}L${x2} ${y2}`} style={WHITE_PEN} />
            <circle className="hx-fill-white" cx={x2} cy={y2} r={4.5} /><circle className="hx-o" cx={x2} cy={y2} r={4.5} />
          </g>
        )
      })}
    </g>
    <circle className="hx-fill-white" cx={80} cy={80} r={14} /><circle {...D} cx={80} cy={80} r={14} style={dl(2)} />
    <circle className="hx-fill-coral hx-dotpulse" cx={80} cy={80} r={5} />
    <Sparks x={134} y={36} />
  </Spot>
)

export const ApiGateway = ({ className }: P) => (
  <Spot title="API gateway" className={className}>
    <path className="hx-fill-blue-soft" d="M52 122V74a28 28 0 0156 0v48z" transform="translate(5 5)" />
    <path className="hx-fill-blue" d="M52 122V74a28 28 0 0156 0v48z" /><L d="M52 122V74a28 28 0 0156 0v48z" />
    <path className="hx-fill-white" d="M64 122V76a16 16 0 0132 0v46z" /><L d="M64 122V76a16 16 0 0132 0v46" n={1} />
    <rect className="hx-fill-amber" x={62} y={30} width={36} height={18} rx={4} /><rect {...D} x={62} y={30} width={36} height={18} rx={4} style={dl(2)} />
    <path className="hx-o" d="M73 34l-5 5 5 5M87 34l5 5-5 5" />
    <rect className="hx-fill-coral" x={74} y={96} width={12} height={9} rx={2} /><L d="M77 96v-3a3 3 0 016 0v3" n={3} />
    {[66, 86, 106].map((y, i) => (
      <g key={y}>
        <L d={`M10 ${y}h30M34 ${y - 4}l6 4-6 4`} n={2 + i} />
        <circle className="hx-fill-mint hx-dotpulse" style={dl(i)} cx={14} cy={y} r={2.6} />
      </g>
    ))}
    <L d="M120 86h30M144 82l6 4-6 4" n={4} />
    <Sparks x={134} y={50} />
  </Spot>
)

export const AuditLogs = ({ className }: P) => (
  <Spot title="Audit logs" className={className}>
    <rect className="hx-fill-blue-soft" x={26} y={30} width={96} height={96} rx={6} />
    <rect className="hx-fill-white" x={20} y={24} width={96} height={96} rx={6} /><rect {...D} x={20} y={24} width={96} height={96} rx={6} />
    <rect className="hx-fill-blue" x={20} y={24} width={96} height={14} rx={6} /><L d="M20 38h96" n={1} />
    {[0, 1, 2, 3, 4].map((i) => {
      const cls = ['hx-fill-mint', 'hx-fill-amber', 'hx-fill-mint', 'hx-fill-coral', 'hx-fill-mint'][i]
      return (
        <g key={i}>
          <circle className={cls} cx={32} cy={52 + i * 13} r={3} />
          <path className="hx-o" d={`M42 ${52 + i * 13}h${[56, 44, 62, 38, 50][i]}`} style={{ stroke: '#94a3b8' }} />
        </g>
      )
    })}
    <circle className="hx-fill-white" cx={112} cy={102} r={20} fillOpacity={0.9} />
    <circle {...D} cx={112} cy={102} r={20} style={dl(3)} />
    <path className="hx-o hx-handle" d="M126 118l16 16" />
    <path className="hx-o" d="M103 100h18M103 108h12" style={{ stroke: '#3b82f6', strokeWidth: 2.4 }} />
    <Sparks x={138} y={40} />
  </Spot>
)

export const AccessControl = ({ className }: P) => (
  <Spot title="Access control" className={className}>
    <rect className="hx-fill-blue-soft" x={72} y={32} width={72} height={92} rx={6} />
    <rect className="hx-fill-white" x={66} y={26} width={72} height={92} rx={6} /><rect {...D} x={66} y={26} width={72} height={92} rx={6} />
    {[0, 1, 2].map((i) => {
      const on = i !== 1
      const y = 40 + i * 27
      return (
        <g key={i}>
          <rect className={on ? 'hx-fill-mint' : 'hx-fill-white'} x={74} y={y} width={26} height={14} rx={7} /><rect {...D} x={74} y={y} width={26} height={14} rx={7} style={dl(1 + i)} />
          <circle className="hx-fill-white" cx={on ? 93 : 81} cy={y + 7} r={4.6} /><circle className="hx-o" cx={on ? 93 : 81} cy={y + 7} r={4.6} />
          <path className="hx-o" d={`M108 ${y + 7}h22`} style={{ stroke: '#94a3b8' }} />
        </g>
      )
    })}
    <g className="hx-arrow">
      <circle className="hx-fill-amber" cx={30} cy={100} r={15} /><circle {...D} cx={30} cy={100} r={15} style={dl(4)} />
      <circle className="hx-fill-white" cx={30} cy={100} r={5} />
      <path className="hx-fill-amber" d="M40 90l26-26 6 6-6 6 6 6-6 6-6-6-14 14z" /><L d="M40 90l26-26 6 6-6 6 6 6-6 6-6-6-14 14" n={4} />
    </g>
    <Sparks x={36} y={52} />
  </Spot>
)

export const DisasterRecovery = ({ className }: P) => (
  <Spot title="Disaster recovery" className={className}>
    <L d="M44 62q36-34 72 0M108 52l8 10-12 2" n={1} />
    <rect className="hx-fill-coral" x={16} y={70} width={52} height={56} rx={5} /><rect {...D} x={16} y={70} width={52} height={56} rx={5} style={dl(1)} />
    <rect className="hx-fill-white" x={24} y={80} width={36} height={10} rx={2} /><rect className="hx-fill-white" x={24} y={96} width={36} height={10} rx={2} />
    <path className="hx-fill-amber hx-badge-pop" d="M46 44l-12 20h9l-4 16 16-22h-10z" /><L d="M46 44l-12 20h9l-4 16 16-22h-10z" n={2} />
    <g className="hx-plug"><L d="M72 100h14M80 94l6 6-6 6" n={3} /></g>
    <rect className="hx-fill-mint" x={92} y={70} width={52} height={56} rx={5} /><rect {...D} x={92} y={70} width={52} height={56} rx={5} style={dl(3)} />
    <rect className="hx-fill-white" x={100} y={80} width={36} height={10} rx={2} /><rect className="hx-fill-white" x={100} y={96} width={36} height={10} rx={2} />
    <circle className="hx-fill-white hx-badge-pop" cx={140} cy={70} r={11} /><circle {...D} cx={140} cy={70} r={11} style={dl(4)} />
    <path className="hx-o hx-pen" d="M134 70l4 4 7-9" />
    <Sparks x={80} y={28} />
  </Spot>
)

export const DnsDomain = ({ className }: P) => (
  <Spot title="DNS and domain" className={className}>
    <circle className="hx-fill-blue-soft" cx={79} cy={89} r={38} />
    <circle className="hx-fill-white" cx={74} cy={84} r={38} />
    <ellipse className="hx-o" cx={74} cy={84} rx={15} ry={38} /><L d="M36 84h76M42 64h64M42 104h64" n={1} />
    <circle {...D} cx={74} cy={84} r={38} style={dl(0)} />
    <g className="hx-pin">
      <path className="hx-fill-coral" d="M92 80c-8-10-11-15-11-20a11 11 0 0122 0c0 5-3 10-11 20z" /><L d="M92 80c-8-10-11-15-11-20a11 11 0 0122 0c0 5-3 10-11 20z" n={2} />
      <circle className="hx-fill-white" cx={92} cy={60} r={4} />
    </g>
    <rect className="hx-fill-amber" x={102} y={20} width={50} height={22} rx={11} /><rect {...D} x={102} y={20} width={50} height={22} rx={11} style={dl(3)} />
    <circle className="hx-fill-white" cx={113} cy={31} r={4} />
    <L d="M123 31h20" n={4} />
    <L d="M118 44l-6 12" n={4} />
    <Sparks x={30} y={44} />
  </Spot>
)

export const MfaAuth = ({ className }: P) => (
  <Spot title="Multi-factor authentication" className={className}>
    <rect className="hx-fill-blue-soft" x={52} y={20} width={62} height={112} rx={10} />
    <rect className="hx-fill-white" x={46} y={14} width={62} height={112} rx={10} /><rect {...D} x={46} y={14} width={62} height={112} rx={10} />
    <L d="M68 22h18" n={1} />
    <circle className="hx-fill-blue-soft" cx={77} cy={52} r={14} />
    <path {...D} d="M77 38a14 14 0 1 1-14 14" style={{ ...dl(2), stroke: '#fbbf24', strokeWidth: 3.4 }} />
    <L d="M77 52v-6M77 52l5 3" n={3} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <rect key={i} className="hx-fill-blue-soft hx-dotpulse" style={dl(i)} x={55 + i * 8} y={80} width={6} height={12} rx={1.5} />
    ))}
    <rect className="hx-fill-blue" x={58} y={104} width={36} height={10} rx={5} /><rect {...D} x={58} y={104} width={36} height={10} rx={5} style={dl(4)} />
    <path className="hx-fill-mint hx-badge-pop" d="M122 76l20 7v17c0 12-10 20-20 25-10-5-20-13-20-25V83z" /><L d="M122 76l20 7v17c0 12-10 20-20 25-10-5-20-13-20-25V83z" n={5} />
    <path className="hx-o hx-pen" d="M113 100l6 6 12-14" style={WHITE_PEN} />
    <Sparks x={30} y={44} />
  </Spot>
)

export const IncidentAlert = ({ className }: P) => (
  <Spot title="Incident alert" className={className}>
    <g className="hx-o hx-dotpulse"><path d="M80 32V18M52 44l-9-9M108 44l9-9M34 70H22M126 70h12" /></g>
    <path className="hx-fill-coral-soft" d="M58 98V80a24 24 0 0 1 48 0v18z" transform="translate(4 4)" />
    <path className="hx-fill-coral" d="M54 96V78a26 26 0 0 1 52 0v18z" /><L d="M54 96V78a26 26 0 0 1 52 0v18z" />
    <rect className="hx-fill-white" x={46} y={96} width={68} height={14} rx={3} /><rect {...D} x={46} y={96} width={68} height={14} rx={3} style={dl(2)} />
    <path className="hx-o" d="M68 78q12-12 24 0" style={{ stroke: '#fff', strokeWidth: 2.2 }} />
    <Sparks x={134} y={44} />
  </Spot>
)
