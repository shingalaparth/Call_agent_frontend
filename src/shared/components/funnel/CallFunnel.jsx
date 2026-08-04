import {
  computeFunnelPcts,
  DEFAULT_FUNNEL_STEPS,
  formatFunnelNumber,
  getBoundaryHeights,
  SVG_H,
  SVG_W,
  wavePath,
} from "@/shared/components/funnel/funnelGeometry";
import { useEffect, useState } from "react";

const FunnelSVG = ({ pcts, steps, loading }) => {
  const [clipW, setClipW] = useState(0);
  const heights = getBoundaryHeights(pcts);
  const colWidth = SVG_W / steps.length;

  const pct1 = pcts[1];
  const pct2 = pcts[2];
  const pct3 = pcts[3];

  // Reset to 0 then grow left-to-right
  useEffect(() => {
    setClipW(0);
    const t = setTimeout(() => setClipW(SVG_W), 60);
    return () => clearTimeout(t);
  }, [pct1, pct2, pct3, loading]);

  return (
    <div className="relative w-full">
      <svg
        viewBox={`0 0 ${SVG_W} ${SVG_H}`}
        preserveAspectRatio="none"
        style={{ width: "100%", height: SVG_H, display: "block" }}
      >
        <defs>
          <clipPath id="funnel-reveal">
            <rect
              x="0"
              y="0"
              height={SVG_H}
              width={loading ? 0 : clipW}
              style={{
                transition: "width 1.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
              }}
            />
          </clipPath>
        </defs>

        <g clipPath="url(#funnel-reveal)">
          {steps.map((step, i) => {
            const x0 = i * colWidth;
            const x1 = (i + 1) * colWidth;
            const h0 = heights[i];
            const h1 = heights[i + 1];
            return (
              <g key={step.key}>
                <path
                  d={wavePath(x0, x1, h0, h1, 14)}
                  fill={step.color}
                  opacity={0.07}
                />
                <path
                  d={wavePath(x0, x1, h0, h1, 7)}
                  fill={step.color}
                  opacity={0.18}
                />
                <path
                  d={wavePath(x0, x1, h0, h1, 0)}
                  fill={step.color}
                  opacity={0.92}
                />
              </g>
            );
          })}
        </g>

        {/* Column dividers */}
        {steps.slice(1).map((_, i) => {
          const x = (i + 1) * colWidth;
          return (
            <line
              key={x}
              x1={x}
              y1={0}
              x2={x}
              y2={SVG_H}
              stroke="rgba(255,255,255,0.07)"
              strokeWidth={1.5}
            />
          );
        })}
      </svg>

      {/* Percentage labels centered over each column */}
      <div className="absolute inset-0 flex pointer-events-none">
        {steps.map((step, i) => (
          <div
            key={step.key}
            className="flex-1 flex items-center justify-center"
          >
            <span className="text-2xl font-bold text-white drop-shadow-lg">
              {loading ? "" : `${pcts[i].toFixed(1)}%`}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

const CallFunnel = ({
  data,
  loading = false,
  steps = DEFAULT_FUNNEL_STEPS,
  className = "",
}) => {
  const pcts = computeFunnelPcts(data);

  return (
    <div
      className={`bg-card border border-border rounded-xl overflow-hidden ${className}`}
    >
      {/* Column headers */}
      <div className="flex">
        {steps.map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.key}
              className="flex-1 flex flex-col items-center gap-1.5 py-4 border-r border-border/30 last:border-r-0"
            >
              <Icon className="h-4 w-4" style={{ color: step.iconColor }} />
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* SVG wave funnel */}
      <FunnelSVG pcts={pcts} steps={steps} loading={loading} />

      {/* Count + drop row */}
      <div className="flex">
        {steps.map((step, i) => {
          const dropPct = i > 0 ? pcts[i] - pcts[i - 1] : null;
          return (
            <div
              key={step.key}
              className="flex-1 flex flex-col items-center py-3 gap-0.5 border-r border-border/30 last:border-r-0"
            >
              <span className="text-sm font-semibold text-foreground">
                {loading ? "..." : formatFunnelNumber(data?.[step.key])}
              </span>
              {dropPct != null && dropPct < 0 && (
                <span className="text-xs font-medium text-red-500">
                  {dropPct.toFixed(1)}%
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CallFunnel;
