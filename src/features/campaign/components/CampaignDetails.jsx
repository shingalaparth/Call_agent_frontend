import { routes } from "@/app/routes/paths";
import { Button } from "@/shared/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui/tooltip";
import { formatDuration } from "@/shared/utils/date";
import { format } from "date-fns";
import {
  CalendarDays,
  Clock,
  Pencil,
  Phone,
  RefreshCw,
  RotateCcw,
  Timer,
  TimerReset,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

const formatSlot = (slot) =>
  `${format(new Date(`1970-01-01T${slot.startTime}:00`), "h:mm a")} – ${format(
    new Date(`1970-01-01T${slot.endTime}:00`),
    "h:mm a",
  )}`;

// Each cell: label row + value row
const Cell = ({ icon: Icon, label, value, className = "" }) => (
  <div className={`px-5 py-4 ${className}`}>
    <div className="flex items-center gap-1.5 mb-1.5">
      <Icon className="h-3 w-3 text-muted-foreground flex-shrink-0" />
      <span className="text-xs text-muted-foreground font-medium leading-none">
        {label}
      </span>
    </div>
    <div className="text-sm font-semibold text-card-foreground leading-snug">
      {value ?? <span className="text-muted-foreground font-normal">—</span>}
    </div>
  </div>
);

const CampaignDetails = ({ campaign, canEdit }) => {
  const navigate = useNavigate();

  const slots = campaign?.slots ?? [];
  const timeSlotValue =
    slots.length > 0 ? (
      <span className="flex items-center gap-1.5 flex-wrap">
        <span>{formatSlot(slots[0])}</span>
        {slots.length > 1 && (
          <Tooltip>
            <TooltipTrigger asChild>
              <span className="text-[11px] font-medium px-1.5 py-0.5 rounded bg-muted text-muted-foreground cursor-default hover:text-foreground transition-colors">
                +{slots.length - 1}
              </span>
            </TooltipTrigger>
            <TooltipContent
              side="bottom"
              className="z-[9999] max-w-xs space-y-1"
            >
              <p className="text-xs font-semibold text-muted mb-1">
                All Time Slots
              </p>
              {slots.map((slot, idx) => (
                <div key={idx} className="text-xs text-muted">
                  {formatSlot(slot)}
                </div>
              ))}
            </TooltipContent>
          </Tooltip>
        )}
      </span>
    ) : null;

  // 9 items → 5 cols row-1 + 4 cols row-2
  const items = [
    {
      icon: CalendarDays,
      label: "Start Date",
      value: campaign?.start_date
        ? format(new Date(campaign.start_date), "MMM d, yyyy")
        : null,
    },
    {
      icon: CalendarDays,
      label: "End Date",
      value: campaign?.end_date
        ? format(new Date(campaign.end_date), "MMM d, yyyy")
        : null,
    },
    { icon: Clock, label: "Time Slots", value: timeSlotValue },
    { icon: TimerReset, label: "Timezone", value: campaign?.timezone },
    {
      icon: RotateCcw,
      label: "Retry Count",
      value:
        campaign?.retry_count != null ? String(campaign.retry_count) : null,
    },
    {
      icon: RefreshCw,
      label: "Re-Attempt Period",
      value: campaign?.re_attempt_period
        ? formatDuration(campaign.re_attempt_period)
        : null,
    },
    {
      icon: Timer,
      label: "Max Call Duration",
      value: campaign?.maximum_call_duration
        ? formatDuration(campaign.maximum_call_duration)
        : null,
    },
    {
      icon: Phone,
      label: "Concurrent Calls",
      value:
        campaign?.max_concurrent_calls != null
          ? String(campaign.max_concurrent_calls)
          : null,
    },
    {
      icon: CalendarDays,
      label: "Max Reschedule",
      value:
        campaign?.maxRescheduledCount != null
          ? String(campaign.maxRescheduledCount)
          : null,
    },
  ];

  // Split into rows of 5 for consistent dividers
  const ROW_SIZE = 5;
  const rows = [];
  for (let i = 0; i < items.length; i += ROW_SIZE) {
    rows.push(items.slice(i, i + ROW_SIZE));
  }

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden mb-6">
      {/* ── Header ─────────────────────────────────────── */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-border">
        <div>
          <h3 className="text-sm font-semibold text-card-foreground">
            Campaign Details
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Schedule and configuration
          </p>
        </div>
        <Button
          variant="ghost"
          size="sm"
          disabled={!canEdit}
          className="gap-1.5 text-muted-foreground hover:text-foreground"
          onClick={() =>
            navigate(
              `${routes.wk.campaign.create}?edit=true&id=${campaign._id}`,
            )
          }
        >
          <Pencil className="h-3.5 w-3.5" />
          Edit
        </Button>
      </div>

      {/* ── Items — table-cell grid ──────────────────────── */}
      {rows.map((row, rowIdx) => (
        <div
          key={rowIdx}
          className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 ${
            rowIdx < rows.length - 1 ? "border-b border-border" : ""
          }`}
        >
          {row.map((item, colIdx) => (
            <Cell
              key={colIdx}
              icon={item.icon}
              label={item.label}
              value={item.value}
              className={
                colIdx < row.length - 1 ? "border-r border-border" : ""
              }
            />
          ))}
        </div>
      ))}
    </div>
  );
};

export default CampaignDetails;
