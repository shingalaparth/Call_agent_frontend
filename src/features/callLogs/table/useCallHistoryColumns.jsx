import ReprocessConfirmDialog from "@/features/callLogs/components/ReprocessConfirmDialog";
import {
  getStatusColor,
  isEvaluatingRow,
} from "@/features/callLogs/utils/callLogsHelpers";
import { CALL_HISTORY_STATUS } from "@/features/callLogs/utils/constants";
import { reprocessCallHistory } from "@/features/campaign/store/campaignSlice";
import CopyablePhone from "@/shared/components/CopyablePhone";
import ShowToolTip from "@/shared/components/ShowToolTip";
import { ADMIN_ROLES } from "@/shared/constants/roles";
import { Button } from "@/shared/ui/button";
import { formatDuration } from "@/shared/utils/date";
import { format } from "date-fns";
import {
  Eye,
  Globe,
  Loader2,
  PhoneIncoming,
  PhoneOutgoing,
  RefreshCw,
} from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { useDispatch } from "react-redux";

export const useCallHistoryColumns = (
  setSelectedCallLogId,
  isFailed = false,
  onReprocessSuccess,
  getWorkspaceId,
) => {
  const dispatch = useDispatch();
  const [reprocessingIds, setReprocessingIds] = useState(new Set());
  const [confirmId, setConfirmId] = useState(null);

  const handleReprocess = useCallback(
    (id, workspaceId) => {
      if (!id) return;
      setReprocessingIds((prev) => new Set(prev).add(id));
      dispatch(reprocessCallHistory(id, workspaceId)).finally(() => {
        setReprocessingIds((prev) => {
          const next = new Set(prev);
          next.delete(id);
          return next;
        });
        onReprocessSuccess?.();
      });
    },
    [dispatch, onReprocessSuccess],
  );

  return useMemo(() => {
    const userRole = localStorage.getItem("role");
    const isAdmin = ADMIN_ROLES.includes(userRole);

    const base = [
      {
        label: "Direction",
        accessor: "call_direction",
        renderCell: (row) => {
          // Check if it's a web call
          const callType = row?.call_type?.toLowerCase();
          if (callType === "web") {
            return (
              <ShowToolTip tooltipContent="Web">
                <div>
                  <Globe className="w-4 h-4 text-purple-500" />
                </div>
              </ShowToolTip>
            );
          }

          // Handle phone calls (inbound/outbound)
          const direction = row?.call_direction?.toLowerCase();
          if (!direction) return "-";

          const isInbound = direction === "inbound";
          const Icon = isInbound ? PhoneIncoming : PhoneOutgoing;
          const tooltipText = isInbound ? "Inbound" : "Outbound";

          return (
            <ShowToolTip tooltipContent={tooltipText}>
              <div>
                <Icon
                  className={`w-4 h-4 ${
                    isInbound ? "text-green-500" : "text-blue-500"
                  }`}
                />
              </div>
            </ShowToolTip>
          );
        },
      },
      {
        label: "Phone",
        accessor: "number",
        renderCell: (row) => (
          <CopyablePhone value={row?.phone_number_id?.number || row?.number} />
        ),
      },

      {
        label: "Status",
        accessor: "status",
        renderCell: (row) => {
          const isEvaluating = isEvaluatingRow({ original: row });

          return isEvaluating ? (
            <span className="font-medium animate-pulse" aria-live="polite">
              Evaluating
            </span>
          ) : (
            <span className={getStatusColor(row?.status)}>
              {row?.status || "-"}
            </span>
          );
        },
      },
      ...(isFailed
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

    const middle = isFailed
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
            renderCell: (row) =>
              row?.createdAt ? format(new Date(row?.createdAt), "PPpp") : "-",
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
        renderCell: (row) => {
          const rowId = row?.historyId || row?._id;
          const isCompleted = row?.status === CALL_HISTORY_STATUS.completed;
          const isEvaluating = isEvaluatingRow({ original: row });
          const isLoading = reprocessingIds.has(rowId);
          return (
            <>
              <div className="flex items-center gap-1">
                <Button
                  size="icon"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedCallLogId(rowId);
                  }}
                  className="rounded-full hover:bg-accent/50 bg-accent cursor-pointer transition-all"
                  title="View Transcript"
                >
                  <Eye className="w-4 h-4 text-foreground" />
                </Button>
                {isCompleted && !isEvaluating && isAdmin && (
                  <Button
                    size="icon"
                    disabled={isLoading}
                    onClick={(e) => {
                      e.stopPropagation();
                      setConfirmId(rowId);
                    }}
                    className="rounded-full hover:bg-accent/50 bg-accent cursor-pointer transition-all"
                    title="Reprocess"
                  >
                    {isLoading ? (
                      <Loader2 className="w-4 h-4 text-foreground animate-spin" />
                    ) : (
                      <RefreshCw className="w-4 h-4 text-foreground" />
                    )}
                  </Button>
                )}
              </div>
              <ReprocessConfirmDialog
                open={confirmId === rowId}
                onOpenChange={(open) => !open && setConfirmId(null)}
                onConfirm={() => {
                  setConfirmId(null);
                  handleReprocess(rowId, getWorkspaceId?.(row));
                }}
              />
            </>
          );
        },
      },
    ];

    return [...base, ...middle, ...actions];
  }, [
    setSelectedCallLogId,
    isFailed,
    reprocessingIds,
    confirmId,
    handleReprocess,
    getWorkspaceId,
  ]);
};
