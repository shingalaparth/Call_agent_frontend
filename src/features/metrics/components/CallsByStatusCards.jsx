import { CALL_STATUS_CARDS } from "@/features/metrics/utils/callStatusConfig";
import { pct } from "@/features/admin/utils/constants";
import { Skeleton } from "@/shared/ui/skeleton";
import { useMemo } from "react";
import { useSelector } from "react-redux";

const CallsByStatusCards = () => {
  const { data, loading } = useSelector(
    (state) => state.metrics.callsByStatusData,
  );

  const { cards, total } = useMemo(() => {
    const totals = data?.totals ?? [];
    const counts = Object.fromEntries(
      totals.map((t) => [t.status, t.count || 0]),
    );
    const grand = totals.reduce((sum, t) => sum + (t.count || 0), 0);

    const built = CALL_STATUS_CARDS.map((card) => {
      const breakdown = card.sources.map((src) => ({
        ...src,
        count: counts[src.status] || 0,
      }));
      const value = breakdown.reduce((sum, b) => sum + b.count, 0);
      const sub =
        breakdown.length > 1
          ? breakdown.map((b) => `${b.count} ${b.label}`).join(" · ")
          : null;
      return { ...card, value, sub };
    }).filter((c) => c.value > 0);

    return { cards: built, total: grand };
  }, [data]);

  if (loading) {
    return <Skeleton className="h-[130px] w-full rounded-xl" />;
  }

  if (!cards.length || total === 0) {
    return (
      <div className="bg-card border border-border rounded-xl p-6 text-center">
        <p className="text-sm text-muted-foreground">
          No call data available for this range
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      <div className="flex items-stretch overflow-x-auto">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          const isLast = idx === cards.length - 1;
          return (
            <div
              key={card.key}
              className="flex items-stretch flex-1 min-w-[150px]"
            >
              <div className="flex-1 flex flex-col justify-between px-4 py-4">
                <div className="flex items-center justify-between mb-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: card.bg }}
                  >
                    <Icon
                      className="h-3.5 w-3.5"
                      style={{ color: card.color }}
                    />
                  </div>
                  <span
                    className="text-[10px] font-semibold px-1.5 py-0.5 rounded-full"
                    style={{
                      backgroundColor: card.bg,
                      color: card.color,
                      border: `1px solid ${card.border}`,
                    }}
                  >
                    {pct(card.value, total)}%
                  </span>
                </div>

                <p
                  className="text-2xl font-bold leading-none mb-1 tabular-nums"
                  style={{ color: card.color }}
                >
                  {card.value.toLocaleString()}
                </p>

                <div>
                  <p className="text-xs font-medium text-foreground">
                    {card.label}
                  </p>
                  {card.sub && (
                    <p className="text-[11px] text-muted-foreground mt-0.5 leading-tight">
                      {card.sub}
                    </p>
                  )}
                </div>
              </div>

              {!isLast && (
                <div className="w-px self-stretch bg-border flex-shrink-0" />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CallsByStatusCards;
