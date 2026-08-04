import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  PhoneIncoming,
  PhoneOff,
  PhoneOutgoing,
  XCircle,
} from "lucide-react";

const STATUS_MAP = {
  completed: { label: "Completed", icon: CheckCircle2, color: "text-green-500", bg: "bg-green-500/10 border-green-500/20" },
  failed: { label: "Failed", icon: XCircle, color: "text-red-500", bg: "bg-red-500/10 border-red-500/20" },
  "no-answer": { label: "No Answer", icon: PhoneOff, color: "text-orange-500", bg: "bg-orange-500/10 border-orange-500/20" },
  initiate: { label: "Initiated", icon: AlertCircle, color: "text-blue-500", bg: "bg-blue-500/10 border-blue-500/20" },
};

const CallCard = ({ item, setSelectedCallLogId }) => {
  const status = STATUS_MAP[item.status] || STATUS_MAP.initiate;
  const DirectionIcon = item.call_direction === "outbound" ? PhoneOutgoing : PhoneIncoming;
  const directionLabel = item.call_direction === "outbound" ? "Outbound" : "Inbound";

  return (
    <div
      className="bg-card border border-border rounded-xl p-4 cursor-pointer transition-all duration-200 hover:border-primary/30 hover:shadow-sm flex items-center justify-between gap-3"
      onClick={() => setSelectedCallLogId(item._id)}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge className={`border text-xs gap-1 ${status.bg} ${status.color}`}>
            <status.icon className="w-3 h-3" />
            {status.label}
          </Badge>
          <Badge variant="secondary" className="text-xs gap-1">
            <DirectionIcon className="w-3 h-3" />
            {directionLabel}
          </Badge>
        </div>
        {item.campaign_id && (
          <p className="text-xs text-muted-foreground truncate hidden sm:block">
            {item.campaign_id.campaign_name}
          </p>
        )}
      </div>

      <Button
        size="icon"
        variant="ghost"
        className="h-8 w-8 rounded-full flex-shrink-0 hover:bg-primary/10 hover:text-primary"
        title="View Transcript"
        onClick={(e) => {
          e.stopPropagation();
          setSelectedCallLogId(item._id);
        }}
      >
        <Eye className="w-4 h-4" />
      </Button>
    </div>
  );
};

export default CallCard;
