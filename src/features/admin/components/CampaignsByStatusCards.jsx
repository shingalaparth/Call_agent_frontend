import StopReasonsModal from "@/features/admin/components/StopReasonsModal";
import {
  CAMPAIGN_STATUS_CARDS,
  CAMPAIGN_STOP_REASON_CARDS,
  CAMPAIGN_STOP_REASON_FALLBACK,
} from "@/features/admin/utils/campaignStatsConfig";
import { pct } from "@/features/admin/utils/constants";
import ShowToolTip from "@/shared/components/ShowToolTip";
import { Skeleton } from "@/shared/ui/skeleton";
import { AlertOctagon } from "lucide-react";
import { useMemo, useState } from "react";
import { useSelector } from "react-redux";

const CampaignsByStatusCards = () => {
  const { data, loading } = useSelector(
    (state) => state.metrics.campaignsByStatusData,
  );
  const [stopReasonsOpen, setStopReasonsOpen] = useState(false);

  const { cards, total } = useMemo(() => {
    const byStatus = data?.byStatus ?? [];
    const countsMap = Object.fromEntries(
      byStatus.map((r) => [r.status, r.count || 0]),
    );
    const grand = byStatus.reduce((sum, r) => sum + (r.count || 0), 0);

    const built = CAMPAIGN_STATUS_CARDS.map((card) => ({
      ...card,
      value: countsMap[card.key] || 0,
    }));

    return { cards: built, total: grand };
  }, [data]);

  const stopReasonCards = useMemo(() => {
    const byStopReason = data?.byStopReason ?? [];
    const knownByKey = Object.fromEntries(
      CAMPAIGN_STOP_REASON_CARDS.map((c) => [c.key, c]),
    );
    const knownOrder = new Map(
      CAMPAIGN_STOP_REASON_CARDS.map((c, i) => [c.key, i]),
    );

    return byStopReason
      .filter((r) => (r.count || 0) > 0)
      .map((r) => {
        const known = knownByKey[r.stopReason];
        const meta = known ?? {
          ...CAMPAIGN_STOP_REASON_FALLBACK,
          key: r.stopReason,
          label: r.stopReason,
          icon: AlertOctagon,
        };
        return { ...meta, value: r.count };
      })
      .sort((a, b) => {
        const ai = knownOrder.has(a.key) ? knownOrder.get(a.key) : 999;
        const bi = knownOrder.has(b.key) ? knownOrder.get(b.key) : 999;
        return ai - bi;
      });
  }, [data]);

  if (loading) {
    return <Skeleton className="h-[130px] w-full rounded-xl" />;
  }

  if (total === 0) {
    return (
      <div className="bg-card border border-border rounded-xl p-6 text-center">
        <p className="text-sm text-muted-foreground">No campaigns found</p>
      </div>
    );
  }

  return (
    <>
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="flex items-stretch overflow-x-auto">
          {cards.map((card, idx) => {
            const Icon = card.icon;
            const isLast = idx === cards.length - 1;
            const isPaused = card.key === "paused";
            return (
              <div
                key={card.key}
                className="flex items-stretch flex-1 min-w-[150px]"
                onClick={
                  isPaused && card.value > 0
                    ? () => setStopReasonsOpen(true)
                    : undefined
                }
              >
                <ShowToolTip
                  tooltipContent="Click to see stop reasons"
                  side="top"
                  disabled={!isPaused || card.value === 0}
                >
                  <div
                    className={`flex-1 flex flex-col justify-between px-4 py-4 ${
                      isPaused && card.value > 0 ? "cursor-pointer" : ""
                    }`}
                  >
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

                    <p className="text-xs font-medium text-foreground">
                      {card.label}
                    </p>
                  </div>
                </ShowToolTip>

                {!isLast && (
                  <div className="w-px self-stretch bg-border flex-shrink-0" />
                )}
              </div>
            );
          })}
        </div>
      </div>

      <StopReasonsModal
        open={stopReasonsOpen}
        onOpenChange={setStopReasonsOpen}
        cards={stopReasonCards}
      />
    </>
  );
};

export default CampaignsByStatusCards;
