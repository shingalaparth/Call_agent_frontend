import { routes } from "@/app/routes/paths";
import {
  getScheduleColor,
  SCHEDULE_COLORS,
} from "@/features/admin/utils/constants";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/shared/ui/tooltip";
import { OctagonPause } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const TOTAL_MINUTES = 24 * 60;
const CANVAS_WIDTH = 1440;
const HOURS = Array.from({ length: 25 }, (_, i) => i);

const timeToMinutes = (timeStr) => {
  const [h, m] = timeStr.split(":").map(Number);
  return h * 60 + m;
};

const minutesToPercent = (minutes) => (minutes / TOTAL_MINUTES) * 100;

const getNowMinutes = () => {
  const now = new Date();
  return now.getHours() * 60 + now.getMinutes();
};

const formatNowLabel = () => {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, "0");
  return `${pad(now.getHours())}:${pad(now.getMinutes())}`;
};

// Backend stop reasons arrive as lower-case phrases (e.g. "outside time window").
// Display with a capitalized first letter — values themselves are already readable.
const formatStopReason = (reason) =>
  reason ? reason.charAt(0).toUpperCase() + reason.slice(1) : null;

const CampaignGanttChart = ({ campaigns = [] }) => {
  const containerRef = useRef(null);
  const [nowMinutes, setNowMinutes] = useState(getNowMinutes);
  const [nowLabel, setNowLabel] = useState(formatNowLabel);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const nowPx = (nowMinutes / TOTAL_MINUTES) * CANVAS_WIDTH;
    el.scrollLeft = Math.max(0, nowPx - el.clientWidth / 2);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setNowMinutes(getNowMinutes());
      setNowLabel(formatNowLabel());
    }, 60_000);
    return () => clearInterval(id);
  }, []);

  const nowPct = minutesToPercent(nowMinutes);

  return (
    <div
      ref={containerRef}
      className="overflow-x-auto relative select-none"
      style={{ cursor: "default" }}
    >
      <div style={{ minWidth: CANVAS_WIDTH, position: "relative" }}>
        {/* Hour label row */}
        <div className="relative h-8 border-b border-border">
          {HOURS.map((h) => (
            <span
              key={h}
              className="absolute top-1.5 text-xs text-muted-foreground -translate-x-1/2 pointer-events-none"
              style={{ left: `${(h / 24) * 100}%` }}
            >
              {h < 24 ? `${h}:00` : ""}
            </span>
          ))}
        </div>

        {/* Grid + rows container */}
        <div className="relative">
          {/* Vertical hour grid lines */}
          {HOURS.slice(0, 24).map((h) => (
            <div
              key={h}
              className="absolute top-0 bottom-0 border-l border-border/20 pointer-events-none"
              style={{ left: `${(h / 24) * 100}%` }}
            />
          ))}

          {/* Current time line */}
          <div
            className="absolute top-0 bottom-0 pointer-events-none z-10"
            style={{ left: `${nowPct}%` }}
          >
            <div className="absolute top-0 w-px h-full bg-red-500" />
            <div className="absolute -top-1 -left-1.5 w-3 h-3 rounded-full bg-red-500 animate-pulse" />
            <div className="absolute top-3 left-2 text-xs text-red-500 font-semibold whitespace-nowrap bg-card px-1 rounded border border-red-500/30">
              {nowLabel}
            </div>
          </div>

          {/* Campaign rows */}
          {campaigns.map((campaign) => {
            const colors = getScheduleColor(
              campaign.status,
              campaign.isRunning,
            );
            const stopReasonLabel = formatStopReason(campaign.stopReason);
            const campaignHref = routes.wk.campaign.get(campaign.id);
            const handleCampaignClick = () => {
              if (campaign.organizationId)
                localStorage.setItem("organization", campaign.organizationId);
              if (campaign.workspaceId)
                localStorage.setItem("workspace", campaign.workspaceId);
            };
            return (
              <a
                key={campaign.id}
                href={campaignHref}
                onClick={handleCampaignClick}
                className="relative h-16 border-b border-border/40 hover:bg-muted/30 transition-colors block"
                style={{ textDecoration: "none", cursor: "pointer" }}
              >
                {campaign.slots.map((slot, i) => {
                  const startMin = timeToMinutes(slot.startTime);
                  const endMin = timeToMinutes(slot.endTime);
                  const leftPct = minutesToPercent(startMin);
                  const widthPct = minutesToPercent(endMin - startMin);
                  return (
                    <Tooltip key={i}>
                      <TooltipTrigger asChild>
                        <div
                          className="absolute top-2 bottom-2 rounded flex flex-col justify-center px-2.5 overflow-hidden"
                          style={{
                            left: `${leftPct}%`,
                            width: `${widthPct}%`,
                            background: colors.bg,
                            cursor: "pointer",
                            borderLeft: `3px solid ${colors.bar}`,
                          }}
                        >
                          <span
                            className="text-xs font-semibold truncate leading-tight"
                            style={{ color: colors.bar }}
                          >
                            {campaign.campaignName}
                          </span>
                          <span
                            className="text-xs truncate leading-tight opacity-80"
                            style={{ color: colors.bar }}
                          >
                            {slot.startTime}–{slot.endTime}
                          </span>
                          <span
                            className="truncate leading-tight opacity-60"
                            style={{ color: colors.bar, fontSize: 10 }}
                          >
                            {campaign.organizationName} ·{" "}
                            {campaign.workspaceName} · {campaign.assistantName}
                          </span>
                          {stopReasonLabel && (
                            <span
                              className="flex items-center gap-1 truncate leading-tight italic"
                              style={{
                                color: colors.bar,
                                fontSize: 10,
                                opacity: 0.85,
                              }}
                            >
                              <OctagonPause
                                className="h-2.5 w-2.5 flex-shrink-0"
                                strokeWidth={2.5}
                              />
                              <span className="truncate">
                                {stopReasonLabel}
                              </span>
                            </span>
                          )}
                        </div>
                      </TooltipTrigger>
                      <TooltipContent side="top" className="space-y-1">
                        <div className="flex items-center justify-between gap-3">
                          <p className="font-semibold">
                            {campaign.campaignName}
                          </p>
                          <span
                            className="text-xs font-medium px-1.5 py-0.5 rounded-full"
                            style={{ color: colors.bar, background: colors.bg }}
                          >
                            {SCHEDULE_COLORS[
                              campaign.status === "play"
                                ? campaign.isRunning
                                  ? "running"
                                  : "queued"
                                : campaign.status
                            ]?.label ?? campaign.status}
                          </span>
                        </div>
                        <p className="opacity-80">
                          {slot.startTime}–{slot.endTime}
                        </p>
                        <div className="border-t border-white/20 my-1" />
                        <p>
                          <span className="opacity-60">Organization: </span>
                          {campaign.organizationName}
                        </p>
                        <p>
                          <span className="opacity-60">Workspace: </span>
                          {campaign.workspaceName}
                        </p>
                        <p>
                          <span className="opacity-60">Assistant: </span>
                          {campaign.assistantName}
                        </p>
                        {stopReasonLabel && (
                          <p className="flex items-center gap-1.5">
                            <OctagonPause className="h-3 w-3 flex-shrink-0" />
                            <span className="opacity-60">Stop reason: </span>
                            {stopReasonLabel}
                          </p>
                        )}
                      </TooltipContent>
                    </Tooltip>
                  );
                })}
              </a>
            );
          })}

          {campaigns.length === 0 && (
            <div className="flex items-center justify-center h-32 text-sm text-muted-foreground">
              No campaigns scheduled for today.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CampaignGanttChart;
