import CopyablePhone from "@/shared/components/CopyablePhone";
import { Button } from "@/shared/ui/button";
import { formatDateTime } from "@/shared/utils/date";
import { Ban } from "lucide-react";

const STATUS_CONFIG = {
  ended: {
    dot: "bg-green-500",
    label: "Ended",
    text: "text-green-500",
  },
  completed: {
    dot: "bg-green-500",
    label: "Completed",
    text: "text-green-500",
  },
  failed: {
    dot: "bg-red-500",
    label: "Failed",
    text: "text-red-500",
  },
  "in-progress": {
    dot: "bg-blue-500 animate-pulse",
    label: "In Progress",
    text: "text-blue-500",
  },
  initiate: {
    dot: "bg-yellow-500 animate-pulse",
    label: "Initiating",
    text: "text-yellow-500",
  },
};

const StatusDot = ({ status }) => {
  const cfg = STATUS_CONFIG[status] ?? {
    dot: "bg-muted-foreground",
    label: status ?? "Pending",
    text: "text-muted-foreground",
  };

  return (
    <div className="flex items-center gap-2">
      <span className={`inline-block w-2 h-2 rounded-full flex-shrink-0 ${cfg.dot}`} />
      <span className={`text-xs font-medium capitalize ${cfg.text}`}>{cfg.label}</span>
    </div>
  );
};

const getCampaignColumns = ({ onAbort } = {}) => [
  {
    label: "Phone",
    accessor: "phone_number",
    renderCell: (row) => <CopyablePhone value={row?.phone_number} />,
  },
  {
    label: "Status",
    accessor: "last_call_history_status",
    renderCell: (row) => (
      <StatusDot status={row?.last_call_history_status} />
    ),
  },
  {
    label: "Retry Count",
    accessor: "call_failed_count",
    renderCell: (row) => (
      <span className="text-sm tabular-nums">{row?.call_failed_count ?? 0}</span>
    ),
  },
  {
    label: "Last Attempt",
    accessor: "updatedAt",
    renderCell: (row) =>
      row?.updatedAt ? (
        <span className="text-muted-foreground text-sm">
          {formatDateTime(row.updatedAt)}
        </span>
      ) : (
        <span className="text-muted-foreground">—</span>
      ),
  },
  {
    id: "abort_action",
    label: "",
    accessor: "_action",
    renderCell: (row) => (
      <div className="flex justify-end">
        <Button
          variant="ghost"
          size="sm"
          className="text-destructive hover:bg-destructive/10 hover:text-destructive"
          onClick={(e) => {
            e.stopPropagation();
            onAbort?.(row);
          }}
        >
          <Ban className="h-4 w-4 mr-1" />
          Abort
        </Button>
      </div>
    ),
  },
];

export default getCampaignColumns;
