import { pct } from "@/features/admin/utils/constants";
import {
  ArrowRight,
  Ban,
  CheckCircle,
  Clock,
  FastForward,
  Info,
  MessageSquare,
  PhoneOff,
  Signal,
  Target,
  TrendingUp,
  Users,
  XCircle,
} from "lucide-react";
import { useState } from "react";

const CampaignStats = ({ stats = {} }) => {
  const [tooltip, setTooltip] = useState(null);
  const total = stats?.total ?? 0;
  const failed = stats?.failed ?? 0;
  const skipped = stats?.skip ?? 0;
  const aborted = stats?.aborted ?? 0;
  const busy = stats?.busy ?? 0;
  const noAnswer = stats?.["no-answer"] ?? 0;
  const notReachable = busy + noAnswer;
  const completed =
    (stats?.completed ?? 0) + (stats?.timeout ?? 0) + (stats?.ended ?? 0);
  const successEval = stats?.successEvaluation ?? 0;

  const completedLongCalls = stats?.completedLongCalls ?? 0;
  const completedShortCalls = stats?.completedShortCalls ?? 0;

  const reachRate = total > 0 ? ((completed / total) * 100).toFixed(1) : null;
  const engagementRate =
    completed > 0 ? ((completedLongCalls / completed) * 100).toFixed(1) : null;
  const conversionRate =
    completedLongCalls > 0
      ? ((successEval / completedLongCalls) * 100).toFixed(1)
      : null;
  const overallConversionRate =
    total > 0 ? ((successEval / total) * 100).toFixed(1) : null;

  const avgSecs = stats?.averageCallDuration ?? 0;
  const avgMins = avgSecs / 60;
  const avgDisplay =
    avgMins >= 1 ? `${avgMins.toFixed(1)}m` : `${avgSecs.toFixed(0)}s`;

  const steps = [
    {
      key: "total",
      label: "Total",
      value: total,
      pctLabel: "100%",
      icon: Users,
      color: "#6366f1",
      bg: "rgba(99,102,241,0.10)",
      border: "rgba(99,102,241,0.25)",
      sub: null,
    },
    {
      key: "failed",
      label: "Failed",
      value: failed,
      pctLabel: `${pct(failed, total)}%`,
      icon: XCircle,
      color: "#ef4444",
      bg: "rgba(239,68,68,0.10)",
      border: "rgba(239,68,68,0.25)",
      sub: null,
    },
    {
      key: "skipped",
      label: "Skipped",
      value: skipped,
      pctLabel: `${pct(skipped, total)}%`,
      icon: FastForward,
      color: "#94a3b8",
      bg: "rgba(148,163,184,0.10)",
      border: "rgba(148,163,184,0.25)",
      sub: null,
    },
    {
      key: "aborted",
      label: "Aborted",
      value: aborted,
      pctLabel: `${pct(aborted, total)}%`,
      icon: Ban,
      color: "#fb7185",
      bg: "rgba(251,113,133,0.10)",
      border: "rgba(251,113,133,0.25)",
      sub: null,
    },
    {
      key: "notReachable",
      label: "Not Reached",
      value: notReachable,
      pctLabel: `${pct(notReachable, total)}%`,
      icon: PhoneOff,
      color: "#ec4899",
      bg: "rgba(236,72,153,0.10)",
      border: "rgba(236,72,153,0.25)",
      sub: `${busy} busy · ${noAnswer} no answer`,
    },
    {
      key: "completed",
      label: "Completed",
      value: completed,
      pctLabel: `${pct(completed, total)}%`,
      icon: CheckCircle,
      color: "#22c55e",
      bg: "rgba(34,197,94,0.10)",
      border: "rgba(34,197,94,0.25)",
      sub: `${completedLongCalls} engaged · ${completedShortCalls} short`,
    },
    {
      key: "avg",
      label: "Avg. Duration",
      value: avgDisplay,
      pctLabel: null,
      icon: Clock,
      color: "#f59e0b",
      bg: "rgba(245,158,11,0.10)",
      border: "rgba(245,158,11,0.25)",
      sub: "per completed call",
      isOutcome: true,
    },
  ];

  const keyMetrics = [
    {
      key: "reach",
      label: "Reach Rate",
      rate: reachRate,
      formula: `${completed} answered / ${total} total`,
      tooltip:
        "How many of your total contacts actually answered the call. Includes all connected calls regardless of duration — the standard outbound reach metric.",
      Icon: Signal,
      accentColor: "#6366f1",
      bgFrom: "rgba(99,102,241,0.12)",
    },
    {
      key: "engagement",
      label: "Engagement Rate",
      rate: engagementRate,
      formula: `${completedLongCalls} long calls / ${completed} answered`,
      tooltip:
        "Of all answered calls, how many resulted in a real conversation vs. an instant hang-up. Long calls indicate genuine engagement; short calls are typically immediate disconnects.",
      Icon: MessageSquare,
      accentColor: "#f59e0b",
      bgFrom: "rgba(245,158,11,0.12)",
    },
    {
      key: "conversion",
      label: "Conversion Rate",
      rate: conversionRate,
      formula: `${successEval} converted / ${completedLongCalls} engaged`,
      tooltip:
        "Of all meaningful conversations, how many achieved the campaign goal. Uses engaged calls as denominator — more accurate than counting short hang-ups against success.",
      Icon: TrendingUp,
      accentColor: "#22c55e",
      bgFrom: "rgba(34,197,94,0.12)",
    },
    {
      key: "overall",
      label: "Overall Conversion",
      rate: overallConversionRate,
      formula: `${successEval} converted / ${total} total`,
      tooltip:
        "End-to-end campaign efficiency — successful outcomes divided by every contact attempted, including skipped and unreached. The headline ROI metric.",
      Icon: Target,
      accentColor: "#8b5cf6",
      bgFrom: "rgba(139,92,246,0.12)",
    },
  ];

  return (
    <>
      <div className="mb-6 rounded-xl border border-border bg-card overflow-hidden">
        {/* Funnel strip */}
        <div className="flex items-stretch overflow-x-auto">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isLast = idx === steps.length - 1;
            const isOutcome = step.isOutcome;

            return (
              <div
                key={step.key}
                className="flex items-stretch flex-1 min-w-[120px]"
              >
                <div
                  className="flex-1 flex flex-col justify-between px-4 py-4 relative"
                  style={{ borderLeft: idx === 0 ? "none" : undefined }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: step.bg }}
                    >
                      <Icon
                        className="h-3.5 w-3.5"
                        style={{ color: step.color }}
                      />
                    </div>
                    {step.pctLabel && (
                      <span
                        className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full"
                        style={{
                          backgroundColor: step.bg,
                          color: step.color,
                          border: `1px solid ${step.border}`,
                        }}
                      >
                        {step.pctLabel}
                      </span>
                    )}
                  </div>

                  <p
                    className="text-2xl font-bold leading-none mb-1"
                    style={{ color: step.color }}
                  >
                    {step.value}
                  </p>

                  <div>
                    <p className="text-xs font-medium text-foreground">
                      {step.label}
                    </p>
                    {step.sub && (
                      <p className="text-[11px] text-muted-foreground mt-0.5 leading-tight">
                        {step.sub}
                      </p>
                    )}
                  </div>

                  {isOutcome && (
                    <div
                      className="absolute top-0 left-0 w-0.5 h-full"
                      style={{ backgroundColor: step.border }}
                    />
                  )}
                </div>

                {!isLast && (
                  <div className="w-px self-stretch bg-border flex-shrink-0" />
                )}
              </div>
            );
          })}
        </div>

        {/* Key Metrics */}
        <div className="border-t border-border">
          <div className="px-4 pt-3 pb-1">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              Key Metrics
            </p>
          </div>
          <div className="flex items-stretch overflow-x-auto">
            {keyMetrics.map((m, idx) => {
              const Icon = m.Icon;
              const isLast = idx === keyMetrics.length - 1;
              return (
                <div
                  key={m.key}
                  className="flex items-stretch flex-1 min-w-[140px] relative"
                >
                  <div
                    className="flex-1 flex flex-col justify-between px-4 py-4 relative"
                    style={{
                      background: `radial-gradient(ellipse at top left, ${m.bgFrom}, transparent 70%)`,
                    }}
                  >
                    {/* top accent line */}
                    <div
                      className="absolute top-0 left-0 right-0 h-0.5"
                      style={{ backgroundColor: m.accentColor }}
                    />

                    <div className="flex items-center justify-between mb-3">
                      <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: m.bgFrom }}
                      >
                        <Icon
                          className="h-3.5 w-3.5"
                          style={{ color: m.accentColor }}
                        />
                      </div>

                      {/* Info button */}
                      <button
                        className="p-1 rounded-full transition-colors hover:bg-black/5 dark:hover:bg-white/10"
                        onMouseEnter={(e) => {
                          const rect = e.currentTarget.getBoundingClientRect();
                          setTooltip({
                            label: m.label,
                            text: m.tooltip,
                            x: rect.left + rect.width / 2,
                            y: rect.top,
                          });
                        }}
                        onMouseLeave={() => setTooltip(null)}
                      >
                        <Info className="h-3 w-3 text-muted-foreground" />
                      </button>
                    </div>

                    <p
                      className="text-2xl font-bold leading-none mb-1"
                      style={{ color: m.accentColor }}
                    >
                      {m.rate !== null ? `${m.rate}%` : "—"}
                    </p>

                    <div>
                      <p className="text-xs font-medium text-foreground">
                        {m.label}
                      </p>
                      <p className="text-[11px] text-muted-foreground mt-0.5 leading-tight">
                        {m.formula}
                      </p>
                    </div>
                  </div>

                  {/* Divider + overlapping arrow badge */}
                  {!isLast && (
                    <>
                      <div className="w-px self-stretch bg-border flex-shrink-0" />
                      <div className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 w-5 h-5 rounded-full border border-border bg-card shadow-sm flex items-center justify-center">
                        <ArrowRight className="h-2.5 w-2.5 text-muted-foreground" />
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Progress bar */}
        {total > 0 && (
          <div className="border-t border-border px-4 py-2.5 flex items-center gap-3">
            <span className="text-[11px] text-muted-foreground flex-shrink-0">
              Overall progress
            </span>
            <div className="flex-1 h-1.5 rounded-full bg-muted overflow-hidden flex">
              <div
                className="h-full rounded-l-full transition-all duration-500"
                style={{
                  width: `${pct(completed, total)}%`,
                  backgroundColor: "#22c55e",
                }}
              />
              <div
                className="h-full transition-all duration-500"
                style={{
                  width: `${pct(notReachable, total)}%`,
                  backgroundColor: "#ec4899",
                }}
              />
              <div
                className="h-full transition-all duration-500"
                style={{
                  width: `${pct(failed, total)}%`,
                  backgroundColor: "#ef4444",
                }}
              />
              <div
                className="h-full transition-all duration-500"
                style={{
                  width: `${pct(skipped, total)}%`,
                  backgroundColor: "#94a3b8",
                }}
              />
            </div>
            <span className="text-[11px] font-semibold text-green-500 flex-shrink-0">
              {pct(completed + notReachable + failed + skipped, total)}% done
            </span>
          </div>
        )}
      </div>

      {/* Fixed tooltip — escapes all overflow containers */}
      {tooltip && (
        <div
          className="fixed z-[9999] w-60 rounded-lg shadow-xl text-[11px] leading-relaxed pointer-events-none"
          style={{
            backgroundColor: "#1e1e2e",
            color: "#e2e8f0",
            top: tooltip.y - 8,
            left: tooltip.x,
            transform: "translate(-50%, -100%)",
          }}
        >
          <div className="px-3 py-2.5">
            <p className="font-semibold mb-1 text-white text-[11px]">
              {tooltip.label}
            </p>
            <p>{tooltip.text}</p>
          </div>
          <div
            className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0"
            style={{
              borderLeft: "5px solid transparent",
              borderRight: "5px solid transparent",
              borderTop: "5px solid #1e1e2e",
            }}
          />
        </div>
      )}
    </>
  );
};

export default CampaignStats;
