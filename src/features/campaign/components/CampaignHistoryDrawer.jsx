import { fetchCampaignHistory } from "@/features/campaign/store/campaignSlice";
import { campaignStatusBadgeColor } from "@/features/campaign/utils/constants";
import { getAvatarStyle } from "@/shared/utils/cardHelpers";
import { formatDateTime } from "@/shared/utils/date";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/shared/ui/sheet";
import { Skeleton } from "@/shared/ui/skeleton";
import { History, Pause, Play, User } from "lucide-react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

const ACTION_ICON = { play: Play, paused: Pause };

const EmailAvatar = ({ email }) => {
  const username = email?.split("@")[0] ?? "";
  const initials = username.slice(0, 2).toUpperCase() || "?";
  const style = getAvatarStyle(email ?? "");

  if (!email) {
    return (
      <div className="h-7 w-7 rounded-full flex items-center justify-center bg-muted border border-border flex-shrink-0">
        <User className="h-3 w-3 text-muted-foreground" />
      </div>
    );
  }

  return (
    <div
      className="h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 border"
      style={style}
    >
      {initials}
    </div>
  );
};

const TimelineItem = ({ item, isLast }) => {
  const colorClass =
    campaignStatusBadgeColor[item.action] ??
    "bg-muted text-muted-foreground border-border";
  const Icon = ACTION_ICON[item.action] ?? History;
  const email = item.performedBy?.email ?? "";

  return (
    <div className="flex gap-4">
      {/* Timeline spine */}
      <div className="flex flex-col items-center flex-shrink-0">
        <span
          className={`h-8 w-8 rounded-full border flex items-center justify-center flex-shrink-0 ${colorClass}`}
        >
          <Icon className="h-3.5 w-3.5" />
        </span>
        {!isLast && <div className="w-px flex-1 bg-border mt-1" />}
      </div>

      {/* Content */}
      <div className={`flex-1 min-w-0 ${isLast ? "pb-0" : "pb-5"}`}>
        <div className="flex items-center justify-between gap-3 mb-1">
          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border capitalize ${colorClass}`}>
            {item.action}
          </span>
          <span className="text-xs text-muted-foreground tabular-nums flex-shrink-0">
            {formatDateTime(item.createdAt, "—")}
          </span>
        </div>

        <div className="flex items-center gap-2 mt-2">
          <EmailAvatar email={email} />
          <span className="text-sm text-muted-foreground truncate">{email || "—"}</span>
        </div>

        {item.reason && (
          <p className="text-xs text-muted-foreground mt-1.5 ml-9">
            Reason: <span className="text-foreground font-medium">{item.reason}</span>
          </p>
        )}
      </div>
    </div>
  );
};

const TimelineSkeleton = () => (
  <div className="flex gap-4">
    <div className="flex flex-col items-center flex-shrink-0">
      <Skeleton className="h-8 w-8 rounded-full" />
      <div className="w-px flex-1 bg-border mt-1" />
    </div>
    <div className="flex-1 pb-5 space-y-2">
      <div className="flex items-center justify-between">
        <Skeleton className="h-5 w-20 rounded-full" />
        <Skeleton className="h-4 w-32" />
      </div>
      <div className="flex items-center gap-2 mt-2">
        <Skeleton className="h-7 w-7 rounded-full" />
        <Skeleton className="h-4 w-40" />
      </div>
    </div>
  </div>
);

const CampaignHistoryDrawer = ({ open, onClose, campaignId }) => {
  const dispatch = useDispatch();
  const { campaignHistory } = useSelector((state) => state.campaign);
  const { loading, data: historyItems } = campaignHistory;
  const total = historyItems?.length ?? 0;

  useEffect(() => {
    if (open && campaignId)
      dispatch(fetchCampaignHistory({ campaignId }));
  }, [open, campaignId, dispatch]);

  return (
    <Sheet open={open} onOpenChange={(v) => !v && onClose()}>
      <SheetContent side="right" className="w-full sm:max-w-md flex flex-col p-0 gap-0">
        <SheetHeader className="px-6 py-4 border-b border-border flex-shrink-0">
          <SheetTitle className="flex items-center gap-2 text-base">
            <History className="h-4 w-4 text-primary" />
            Campaign History
            {!loading && total > 0 && (
              <span className="ml-1 text-xs bg-muted text-muted-foreground px-2 py-0.5 rounded-full font-medium">
                {total}
              </span>
            )}
          </SheetTitle>
        </SheetHeader>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {loading ? (
            <div className="space-y-0">
              {Array.from({ length: 4 }).map((_, i) => (
                <TimelineSkeleton key={i} />
              ))}
            </div>
          ) : !historyItems?.length ? (
            <div className="flex flex-col items-center justify-center h-48 gap-3 text-muted-foreground">
              <History className="h-10 w-10 opacity-20" />
              <p className="text-sm">No activity yet</p>
            </div>
          ) : (
            <div>
              {historyItems.map((item, i) => (
                <TimelineItem
                  key={item._id}
                  item={item}
                  isLast={i === historyItems.length - 1}
                />
              ))}
            </div>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default CampaignHistoryDrawer;
