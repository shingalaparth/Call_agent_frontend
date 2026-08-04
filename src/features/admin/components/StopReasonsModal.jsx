import { pct } from "@/features/admin/utils/constants";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/shared/ui/dialog";

const StopReasonsModal = ({ open, onOpenChange, cards }) => {
  const total = cards.reduce((s, c) => s + c.value, 0);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Paused — Stop Reasons</DialogTitle>
        </DialogHeader>

        {cards.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            No stop reason data available
          </p>
        ) : (
          <div className="space-y-2 mt-2">
            {cards.map((card) => {
              const Icon = card.icon;
              return (
                <div
                  key={card.key}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg border border-border"
                  style={{ backgroundColor: card.bg }}
                >
                  <div
                    className="w-7 h-7 rounded-md flex items-center justify-center flex-shrink-0"
                    style={{
                      backgroundColor: card.bg,
                      border: `1px solid ${card.border}`,
                    }}
                  >
                    <Icon
                      className="h-3.5 w-3.5"
                      style={{ color: card.color }}
                    />
                  </div>
                  <p className="text-sm font-medium text-foreground flex-1">
                    {card.label}
                  </p>
                  <div className="flex items-center gap-2">
                    <span
                      className="text-xs font-semibold px-1.5 py-0.5 rounded-full"
                      style={{
                        backgroundColor: card.bg,
                        color: card.color,
                        border: `1px solid ${card.border}`,
                      }}
                    >
                      {pct(card.value, total)}%
                    </span>
                    <span
                      className="text-sm font-bold tabular-nums"
                      style={{ color: card.color }}
                    >
                      {card.value.toLocaleString()}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default StopReasonsModal;
