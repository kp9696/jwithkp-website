import type { ReactElement } from "react";

/** 24×24 line-art icons. Stroke is fixed at 2px on screen via non-scaling-stroke. */
type Shape = { d: string } | { c: [number, number, number] } | { r: [number, number, number, number, number] };

const ICONS = {
  clock: [{ c: [12, 12, 9] }, { d: "M12 7v5l3 2" }],
  calendar: [{ r: [3, 5, 18, 16, 2] }, { d: "M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4" }],
  payroll: [{ r: [2, 6, 20, 12, 2] }, { c: [12, 12, 3] }, { d: "M6 12h.01M18 12h.01" }],
  shield: [{ d: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" }],
  heart: [{ d: "M12 20s-8-4.7-8-10a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 5.3-8 10-8 10z" }],
  receipt: [{ d: "M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" }],
  percent: [{ d: "M19 5L5 19" }, { c: [7, 7, 2] }, { c: [17, 17, 2] }],
  admin: [{ d: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z" }, { c: [12, 10, 2.5] }, { d: "M7.5 16c1-2 2.8-3 4.5-3s3.5 1 4.5 3" }],
  team: [{ c: [12, 6, 3] }, { c: [5, 17, 3] }, { c: [19, 17, 3] }, { d: "M12 9v4M12 13H5v1M12 13h7v1" }],
  user: [{ c: [12, 8, 4] }, { d: "M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" }],
  tick: [{ d: "M4 12l5 5L20 6" }],
} satisfies Record<string, Shape[]>;

export type IconName = keyof typeof ICONS;

export function Icon({ name, x = 0, y = 0, size = 24 }: { name: IconName; x?: number; y?: number; size?: number }) {
  const shapes: Shape[] = ICONS[name];
  return (
    <g className="hx-ic" transform={`translate(${x} ${y}) scale(${size / 24})`} aria-hidden="true">
      {shapes.map((s, i): ReactElement => {
        if ("d" in s) return <path key={i} d={s.d} vectorEffect="non-scaling-stroke" />;
        if ("c" in s) return <circle key={i} cx={s.c[0]} cy={s.c[1]} r={s.c[2]} vectorEffect="non-scaling-stroke" />;
        return <rect key={i} x={s.r[0]} y={s.r[1]} width={s.r[2]} height={s.r[3]} rx={s.r[4]} vectorEffect="non-scaling-stroke" />;
      })}
    </g>
  );
}
