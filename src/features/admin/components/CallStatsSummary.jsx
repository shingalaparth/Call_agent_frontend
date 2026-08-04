import { formatFunnelNumber } from "@/shared/components/funnel/funnelGeometry";
import ShowToolTip from "@/shared/components/ShowToolTip";
import { formatDuration, formatDurationMinutes } from "@/shared/utils/date";
import { Clock, Timer } from "lucide-react";

const CallStatsSummary = ({ data, loading }) => {
  const successRate =
    data?.answered_calls > 0
      ? ((data.successful_calls / data.answered_calls) * 100).toFixed(1)
      : null;

  const stats = [
    { label: "Answered", key: "answered_calls" },
    { label: "Engaged", key: "engaged_calls" },
    { label: "Successful", key: "successful_calls", showRate: true },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
      <div className="bg-card border border-border rounded-xl p-4 flex items-center gap-3">
        <div className="bg-primary/10 rounded-lg p-2.5 flex-shrink-0">
          <Clock className="h-4 w-4 text-primary" />
        </div>
        <div className="min-w-0">
          <div className="text-xs text-muted-foreground font-medium">
            Total Minutes
          </div>
          <div className="text-xl font-bold text-foreground">
            {loading
              ? "..."
              : data?.total_seconds != null
              ? formatDurationMinutes(data.total_seconds)
              : "-"}
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-4 flex items-center gap-3">
        <div className="bg-primary/10 rounded-lg p-2.5 flex-shrink-0">
          <Timer className="h-4 w-4 text-primary" />
        </div>
        <div className="min-w-0">
          <div className="text-xs text-muted-foreground font-medium">
            Avg Duration
          </div>
          <div className="text-xl font-bold text-foreground">
            {loading
              ? "..."
              : data?.total_seconds != null && data?.answered_calls
              ? formatDuration(data.total_seconds / data.answered_calls)
              : "-"}
          </div>
        </div>
      </div>

      {stats.map((badge) => (
        <div
          key={badge.label}
          className="bg-card border border-border rounded-xl p-4 flex flex-col justify-center"
        >
          <div className="flex items-center justify-between text-xs font-medium text-muted-foreground">
            {badge.label}

            {badge.showRate && !loading && successRate && (
              <ShowToolTip tooltipContent="Success Rate = Successful / Answered">
                <span className="cursor-help rounded-full bg-primary/10 px-2 py-0.5 text-[10px] text-primary">
                  {successRate}%
                </span>
              </ShowToolTip>
            )}
          </div>

          <div className="text-xl font-bold text-foreground mt-1">
            {loading ? "..." : formatFunnelNumber(data?.[badge.key])}
          </div>
        </div>
      ))}
    </div>
  );
};

export default CallStatsSummary;
