import {
  CALL_LOGS_STAGE,
  CALL_LOGS_TYPE,
} from "@/features/callLogs/utils/constants";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { formatDateTime } from "@/shared/utils/date";
import {
  ArrowDown,
  Calendar,
  CheckCircle,
  ChevronDown,
  ChevronRight,
  Clock,
  ExternalLink,
  Mail,
  ShoppingBag,
  XCircle,
} from "lucide-react";
import { useMemo, useState } from "react";

const EVENT_TYPE_CONFIG = {
  [CALL_LOGS_TYPE.googleCalendar]: {
    icon: Calendar,
    color: "text-blue-500",
    label: "Calendar Event Created",
  },
  [CALL_LOGS_TYPE.email]: {
    icon: Mail,
    color: "text-red-500",
    label: "Email Sent",
  },
  [CALL_LOGS_TYPE.call]: {
    icon: Clock,
    color: "text-orange-500",
    label: "Call Event",
  },
  [CALL_LOGS_TYPE.failed]: {
    icon: XCircle,
    color: "text-red-500",
    label: "Error",
  },
  [CALL_LOGS_TYPE.shopify]: {
    icon: ShoppingBag,
    color: "text-purple-500",
    label: "Shopify Event",
  },
};

const TimelineEventIcon = ({ eventType }) => {
  const config = EVENT_TYPE_CONFIG[eventType];
  if (!config) return <CheckCircle className="w-3.5 h-3.5 text-muted-foreground" />;
  const IconComponent = config.icon;
  return <IconComponent className={`w-3.5 h-3.5 ${config.color}`} />;
};

const TimelineEvent = ({ event, isLastInSection }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const hasData = event.data && Object.keys(event.data).length > 0;

  const formatData = useMemo(() => {
    return (value) => {
      if (value === null || value === undefined) return "No data";
      if (typeof value === "string") {
        const jsonMatch = value.match(/\{.*\}|\[.*\]/s);
        if (jsonMatch) {
          try {
            return JSON.stringify(JSON.parse(jsonMatch[0]), null, 2);
          } catch {
            return value;
          }
        }
        return value;
      }
      return JSON.stringify(value, null, 2);
    };
  }, []);

  return (
    <div className="relative">
      {!isLastInSection && (
        <div className="absolute left-[19px] top-10 w-0.5 h-full bg-border" />
      )}

      <div className="absolute left-3.5 top-3 w-3 h-3 bg-background border-2 border-border rounded-full flex items-center justify-center">
        <div className="w-1.5 h-1.5 bg-primary rounded-full" />
      </div>

      <div className="ml-10 pb-4">
        <div className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="flex items-start justify-between gap-3 px-3.5 py-3">
            <div className="flex items-start gap-2.5 flex-1 min-w-0">
              <TimelineEventIcon eventType={event?.type} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium leading-snug">{event?.description}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {formatDateTime(event.createdAt)}
                </p>
              </div>
            </div>
            {hasData && (
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6 flex-shrink-0"
                onClick={() => setIsExpanded(!isExpanded)}
              >
                {isExpanded ? (
                  <ChevronDown className="w-3.5 h-3.5" />
                ) : (
                  <ChevronRight className="w-3.5 h-3.5" />
                )}
              </Button>
            )}
          </div>

          {isExpanded && hasData && (
            <div className="border-t border-border px-3.5 py-3 bg-muted/20 space-y-3">
              {/* Google Calendar */}
              {event.type === CALL_LOGS_TYPE.googleCalendar && (
                <div className="space-y-1 text-xs">
                  <p className="font-medium text-foreground">
                    {event.data?.apiResponse?.created?.summary}
                  </p>
                  <p className="text-muted-foreground">
                    {formatDateTime(
                      event.data?.apiResponse?.created?.start?.dateTime,
                    )}{" "}
                    –{" "}
                    {formatDateTime(
                      event.data?.apiResponse?.created?.end?.dateTime,
                    )}
                  </p>
                  {event.data?.apiResponse?.created?.hangoutLink && (
                    <a
                      href={event.data.apiResponse.created.hangoutLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline flex items-center gap-1 mt-1"
                    >
                      <ExternalLink className="w-3 h-3" />
                      Join Meeting
                    </a>
                  )}
                </div>
              )}

              {/* Email */}
              {event.type === CALL_LOGS_TYPE.email && (
                <div className="space-y-1 text-xs">
                  <p className="text-muted-foreground">
                    <span className="font-medium text-foreground">To: </span>
                    {Array.isArray(event.data?.aiPayload?.to)
                      ? event.data.aiPayload.to.join(", ")
                      : "—"}
                  </p>
                  <p className="text-muted-foreground">
                    <span className="font-medium text-foreground">Status: </span>
                    {event.data?.apiResponse?.success ? "Delivered" : "Failed"}
                  </p>
                </div>
              )}

              {/* Error / generic */}
              {(event.type === CALL_LOGS_TYPE.failed ||
                ![
                  CALL_LOGS_TYPE.googleCalendar,
                  CALL_LOGS_TYPE.email,
                ].includes(event.type)) && (
                <pre className="text-xs text-foreground whitespace-pre-wrap break-words font-mono">
                  {formatData(event?.data)}
                </pre>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const TimelineSection = ({ callLogs = [] }) => {
  const sortedLogs = useMemo(() => {
    if (!callLogs?.length) return [];
    return [...callLogs].sort(
      (a, b) =>
        new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    );
  }, [callLogs]);

  const { beforeCallLogs, afterCallLogs } = useMemo(() => {
    const before = sortedLogs.filter(
      (log) => log.logStage === CALL_LOGS_STAGE.beforeCall,
    );
    const after = sortedLogs.filter(
      (log) => log.logStage === CALL_LOGS_STAGE.afterCall || !log.logStage,
    );
    return { beforeCallLogs: before, afterCallLogs: after };
  }, [sortedLogs]);

  if (!sortedLogs.length) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        <Clock className="w-10 h-10 mx-auto mb-3 opacity-30" />
        <p className="text-sm">No timeline events available</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {beforeCallLogs.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Before Call
            </p>
            <Badge
              variant="secondary"
              className="text-[11px] px-1.5 py-0 h-4"
            >
              {beforeCallLogs.length}
            </Badge>
          </div>
          {beforeCallLogs.map((event, index) => (
            <TimelineEvent
              key={event._id}
              event={event}
              isLastInSection={index === beforeCallLogs.length - 1}
            />
          ))}
        </div>
      )}

      {beforeCallLogs.length > 0 && afterCallLogs.length > 0 && (
        <div className="flex justify-center py-2">
          <div className="flex items-center gap-2 bg-muted/50 px-3 py-1.5 rounded-full">
            <ArrowDown className="w-3.5 h-3.5 text-muted-foreground" />
            <span className="text-xs text-muted-foreground font-medium">
              Call Completed
            </span>
            <ArrowDown className="w-3.5 h-3.5 text-muted-foreground" />
          </div>
        </div>
      )}

      {afterCallLogs.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              After Call
            </p>
            <Badge
              variant="secondary"
              className="text-[11px] px-1.5 py-0 h-4"
            >
              {afterCallLogs.length}
            </Badge>
          </div>
          {afterCallLogs.map((event, index) => (
            <TimelineEvent
              key={event._id}
              event={event}
              isLastInSection={index === afterCallLogs.length - 1}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const TimelineTab = ({ callLogs = [] }) => {
  return <TimelineSection callLogs={callLogs} />;
};

export default TimelineTab;
