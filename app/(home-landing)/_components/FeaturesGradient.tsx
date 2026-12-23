import { howItWorks } from "@/lib/data";
import React, { useId } from "react";

const PATTERN_PRESETS: number[][][] = [
  [
    [7, 2],
    [9, 4],
    [8, 1],
    [10, 3],
    [7, 5],
  ],
  [
    [8, 2],
    [10, 1],
    [7, 4],
    [9, 5],
    [11, 3],
  ],
  [
    [7, 1],
    [9, 3],
    [10, 5],
    [8, 4],
    [11, 2],
  ],
  [
    [8, 1],
    [10, 2],
    [7, 3],
    [9, 4],
    [11, 5],
  ],
];

export function FeaturesGradient() {
  return (
    <div className="w-full py-6">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {howItWorks.map((feature, index) => (
          <div
            key={feature.title}
            className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-b from-neutral-900 to-neutral-950 p-6 transition-colors hover:border-primary/40"
          >
            <Grid size={20} pattern={PATTERN_PRESETS[index % PATTERN_PRESETS.length]} />
            <span className="relative z-20 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-primary/30 bg-primary/10 font-mono text-xs font-semibold text-primary">
              0{index + 1}
            </span>
            <p className="relative z-20 mt-4 text-base font-semibold text-white">
              {feature.title}
            </p>
            <p className="relative z-20 mt-2 text-sm leading-relaxed text-neutral-400">
              {feature.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export const Grid = ({
  pattern,
  size,
}: {
  pattern?: number[][];
  size?: number;
}) => {
  const p = pattern ?? PATTERN_PRESETS[0];
  return (
    <div className="pointer-events-none absolute left-1/2 top-0 -ml-20 -mt-2 h-full w-full [mask-image:linear-gradient(white,transparent)]">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/25 to-transparent opacity-100 [mask-image:radial-gradient(farthest-side_at_top,white,transparent)]">
        <GridPattern
          width={size ?? 20}
          height={size ?? 20}
          x="-12"
          y="4"
          squares={p}
          className="absolute inset-0 h-full w-full fill-primary/15 stroke-primary/20 mix-blend-overlay"
        />
      </div>
    </div>
  );
};

export function GridPattern({ width, height, x, y, squares, ...props }: any) {
  const patternId = useId();

  return (
    <svg aria-hidden="true" {...props}>
      <defs>
        <pattern
          id={patternId}
          width={width}
          height={height}
          patternUnits="userSpaceOnUse"
          x={x}
          y={y}
        >
          <path d={`M.5 ${height}V.5H${width}`} fill="none" />
        </pattern>
      </defs>
      <rect
        width="100%"
        height="100%"
        strokeWidth={0}
        fill={`url(#${patternId})`}
      />
      {squares && (
        <svg x={x} y={y} className="overflow-visible">
          {squares.map(([sx, sy]: number[]) => (
            <rect
              strokeWidth="0"
              key={`${sx}-${sy}`}
              width={width + 1}
              height={height + 1}
              x={sx * width}
              y={sy * height}
            />
          ))}
        </svg>
      )}
    </svg>
  );
}
