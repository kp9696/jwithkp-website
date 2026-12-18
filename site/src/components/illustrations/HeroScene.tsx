import { useId } from "react";
import { D, dl, Sparks } from "./Spots";
import "./hrms-motion.css";

const LEFT = "M40 200C160 190 200 150 300 130S400 108 470 104";
const RIGHT_REV = "C440 120 430 132 360 146C290 160 240 192 120 200";
const MID = "M80 200C200 191 245 155 330 138S420 114 475 108";

/** Original hero scene: a bus on a winding road toward a rising sun. Wide, 480×200 viewBox. */
export function RoadHero({ className }: { className?: string }) {
  const uid = useId();
  return (
    <svg className={`hx-svg hx-spot hx-wide ${className ?? ""}`} viewBox="0 0 480 200" role="img" aria-labelledby={uid}>
      <title id={uid}>A bus travelling down a winding road toward the sunrise</title>

      <g aria-hidden="true">
        <path className="hx-fill-blue" d="M392 104L430 66L480 50V108z" />
        <path className="hx-o hx-d" pathLength={1} d="M386 104L428 62L480 46" style={dl(2)} />
        <circle className="hx-fill-coral-soft" cx={356} cy={78} r={27} />
        <circle className="hx-fill-coral hx-sun" cx={352} cy={74} r={24} />
        <path className="hx-o hx-d" pathLength={1} d="M0 104H476" style={dl(0)} />
        <path className="hx-o hx-d" pathLength={1} d="M28 104L68 76L96 94L128 80L172 104" style={dl(1)} />
        <path className="hx-o hx-d" pathLength={1} d="M214 86c8-8 20-8 26 0" style={dl(3)} />
      </g>
      <g className="hx-cloud" aria-hidden="true"><path className="hx-o hx-d" pathLength={1} d="M120 44c6-10 20-10 24 0 8-2 12 6 6 10h-32c-6-2-6-8 2-10z" style={dl(4)} /></g>

      <g aria-hidden="true">
        <path className="hx-road" d={`${LEFT}L480 112${RIGHT_REV}Z`} />
        <path className="hx-o hx-d" pathLength={1} d={LEFT} style={dl(2)} />
        <path className="hx-o hx-d" pathLength={1} d="M120 200C240 192 290 160 360 146S440 120 480 112" style={dl(3)} />
        <path className="hx-o hx-lane" d={MID} />
      </g>

      <g transform="translate(214 122) rotate(-9)">
        <g className="hx-bus">
          <rect className="hx-fill-blue-soft" x={3} y={3} width={66} height={32} rx={6} />
          <rect {...D} x={0} y={0} width={66} height={32} rx={6} style={dl(5)} />
          <rect className="hx-fill-coral" x={1} y={22} width={64} height={5} />
          {[7, 21, 35].map((x) => <rect key={x} {...D} x={x} y={6} width={11} height={10} rx={2} style={dl(6)} />)}
          <rect {...D} x={50} y={6} width={11} height={22} rx={2} style={dl(7)} />
          <circle className="hx-fill-coral" cx={63} cy={26} r={1.8} />
          {[15, 50].map((x) => (
            <g key={x}><circle className="hx-fill-white" cx={x} cy={34} r={6} /><circle {...D} cx={x} cy={34} r={6} style={dl(8)} /><circle className="hx-o" cx={x} cy={34} r={1.6} /></g>
          ))}
        </g>
      </g>

      <Sparks x={300} y={44} />
      <Sparks x={60} y={150} />
    </svg>
  );
}
