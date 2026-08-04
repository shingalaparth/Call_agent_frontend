import {
  getStatusColor,
  isEvaluatingRow,
} from "@/features/callLogs/utils/callLogsHelpers";
import CopyablePhone from "@/shared/components/CopyablePhone";
import ShowToolTip from "@/shared/components/ShowToolTip";
import { Button } from "@/shared/ui/button";
import { formatDuration } from "@/shared/utils/date";
import { format } from "date-fns";
import { Eye } from "lucide-react";
import { useMemo } from "react";

export const useCampaignCallHistoryColumns = (
  setSelectedCallLogId,
  options = {}
) => {
  const {
    isFailed = false,
    showLastAttemptOnly = false,
    lastRescheduledAt = false,
    showRetryCount = false,
  } = options;
  return useMemo(() => {
    const base = [
      {
        label: "Phone",
        accessor: "number",
        renderCell: (row) => (
          <CopyablePhone
            value={
              row?.phone_number ||
              row?.phone_number_id?.number ||
              row?.number ||
              "-"
            }
          />
        ),
      },

      {
        label: "Status",
        accessor: "status",
        renderCell: (row) => {
          const isEvaluating = isEvaluatingRow({ original: row });
          const status = row?.last_call_history_status || row?.status || "-";

          return isEvaluating ? (
            <span className="font-medium animate-pulse" aria-live="polite">
              Evaluating
            </span>
          ) : (
            <span className={getStatusColor(status)}>{status}</span>
          );
        },
      },
      ...(isFailed || showLastAttemptOnly
        ? []
        : [
            {
              label: "Duration",
              accessor: "duration_seconds",
              renderCell: (row) =>
                row?.duration_seconds
                  ? formatDuration(row.duration_seconds)
                  : "-",
            },
          ]),
    ];

    const retryCountColumn = showRetryCount
      ? [
          {
            label: "Retry Count",
            accessor: "call_failed_count",
          },
        ]
      : [];

    const middle = showLastAttemptOnly
      ? [
          {
            label: "Last Attempt",
            accessor: "createdAt",
            renderCell: (row) => {
              // Campaign contacts structure uses updatedAt
              const date = row?.updatedAt || row?.createdAt;
              return date ? format(new Date(date), "PPpp") : "-";
            },
          },
        ]
      : lastRescheduledAt
      ? [
          {
            label: "Rescheduled Date",
            accessor: "lastRescheduledAt",
            renderCell: (row) =>
              row?.lastRescheduledAt
                ? format(new Date(row.lastRescheduledAt), "PPpp")
                : "-",
          },
        ]
      : isFailed
      ? [
          {
            label: "Error",
            accessor: "error",
            renderCell: (item) =>
              item?.error ? (
                <ShowToolTip side="left" tooltipContent={item?.error}>
                  <span>{item?.error}</span>
                </ShowToolTip>
              ) : (
                "-"
              ),
          },
          {
            label: "Last Attempt",
            accessor: "createdAt",
            renderCell: (row) => {
              // Campaign contacts structure uses updatedAt
              const date = row?.updatedAt || row?.createdAt;
              return date ? format(new Date(date), "PPpp") : "-";
            },
          },
        ]
      : [
          {
            label: "Ended Reason",
            accessor: "ended_reason",
            renderCell: (item) =>
              item.ended_reason ? (
                <ShowToolTip tooltipContent={item.ended_reason}>
                  <span>{item?.ended_reason}</span>
                </ShowToolTip>
              ) : (
                "-"
              ),
          },
          {
            label: "Success Evaluation",
            accessor: "success_evaluation",
            renderCell: (item) => (
              <span>{item.success_evaluation ? "True" : "False"}</span>
            ),
          },
          {
            label: "Started At",
            accessor: "startedAt",
            renderCell: (row) =>
              row?.startedAt ? format(new Date(row.startedAt), "PPpp") : "-",
          },
          {
            label: "Ended At",
            accessor: "endedAt",
            renderCell: (row) =>
              row?.endedAt ? format(new Date(row.endedAt), "PPpp") : "-",
          },
        ];

    const actions = [
      {
        label: "Actions",
        renderCell: (row) => (
          <Button
            size="icon"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedCallLogId(row?.historyId || row?._id);
            }}
            className="rounded-full hover:bg-accent/50 bg-accent cursor-pointer transition-all"
            title="View Transcript"
          >
            <Eye className="w-4 h-4 text-foreground" />
          </Button>
        ),
      },
    ];

    return [...base, ...retryCountColumn, ...middle, ...actions];
  }, [
    setSelectedCallLogId,
    isFailed,
    showLastAttemptOnly,
    lastRescheduledAt,
    showRetryCount,
  ]);
};
