import { getStatusColor } from "@/features/callLogs/utils/callLogsHelpers";
import { convertCredit } from "@/features/wallet/utils/credit";
import CopyablePhone from "@/shared/components/CopyablePhone";
import ShowToolTip from "@/shared/components/ShowToolTip";
import { formatDateTime, formatDuration } from "@/shared/utils/date";
import { encrypt } from "@/shared/utils/encrypt";
import {
  CreditCard,
  ExternalLink,
  Globe,
  PhoneIncoming,
  PhoneOutgoing,
} from "lucide-react";
import { useMemo } from "react";

const Credit = () => {
  const handleCallClick = (e, row) => {
    e.preventDefault();
    e.stopPropagation();

    if (!row.callHistory?._id) return;

    const workspace = encrypt(row.workspace);
    const history = encrypt(row.callHistory._id);
    const baseUrl = window.location.origin;
    const link = `${baseUrl}/public-history?workspace=${workspace}&history=${history}`;

    window.open(link, "_blank", "noopener,noreferrer");
  };

  const getCallTypeInfo = (row) => {
    if (row.transaction_type === "credit") {
      return {
        Icon: CreditCard,
        colorClass: "text-emerald-500",
        description: "Credits Added",
      };
    }

    const call = row.callHistory;
    const callType = call?.call_type?.toLowerCase();
    const direction = call?.call_direction?.toLowerCase();

    if (callType === "web") {
      return {
        Icon: Globe,
        colorClass: "text-purple-500",
        description: "Web Call",
      };
    }

    if (direction === "inbound") {
      return {
        Icon: PhoneIncoming,
        colorClass: "text-green-500",
        description: call?.toNumber ? `From: ${call.toNumber}` : "Inbound Call",
      };
    }

    return {
      Icon: PhoneOutgoing,
      colorClass: "text-blue-500",
      description: call?.toNumber ? `To: ${call.toNumber}` : "Outbound Call",
    };
  };

  const columns = useMemo(
    () => [
      {
        label: "Date",
        accessor: "createdAt",
        renderCell: (row) => formatDateTime(row.createdAt),
      },
      {
        label: "Phone",
        accessor: "description",
        renderCell: (row) => {
          const isCallable = !!row.callHistory?._id;
          const { Icon, colorClass, description } = getCallTypeInfo(row);

          if (!isCallable) {
            return (
              <div className="flex items-center gap-2">
                <Icon className={`h-4 w-4 ${colorClass}`} />
                <span>{description}</span>
              </div>
            );
          }

          const phoneNumber =
            row.callHistory?.toNumber || row.callHistory?.number;

          return (
            <div className="flex items-center gap-2">
              <div
                onClick={(e) => handleCallClick(e, row)}
                className="group flex items-center gap-1.5 cursor-pointer hover:text-primary"
              >
                <Icon className={`h-4 w-4 ${colorClass}`} />
                {phoneNumber ? (
                  <CopyablePhone value={phoneNumber} />
                ) : (
                  <span>{description}</span>
                )}
                <ExternalLink className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          );
        },
      },
      {
        label: "Status",
        accessor: "callHistory.status",
        renderCell: (row) => {
          if (row.transaction_type === "credit") return "—";
          const status = row.callHistory?.status;
          return status ? (
            <span className={getStatusColor(status)}>{status}</span>
          ) : (
            "—"
          );
        },
      },
      {
        label: "Duration",
        accessor: "callHistory.duration_seconds",
        renderCell: (row) => {
          if (row.transaction_type === "credit") return "—";
          const dur = row.callHistory?.duration_seconds;
          return dur != null ? formatDuration(dur) : "—";
        },
      },
      {
        label: "Ended Reason",
        accessor: "callHistory.ended_reason",
        renderCell: (row) => {
          if (row.transaction_type === "credit") return "—";
          const reason = row.callHistory?.ended_reason;
          return reason ? (
            <ShowToolTip tooltipContent={reason}>
              <span className="truncate max-w-[150px] inline-block">
                {reason}
              </span>
            </ShowToolTip>
          ) : (
            "—"
          );
        },
      },
      {
        label: "Credits",
        accessor: "credits",
        renderCell: (row) => {
          const isCredit = row.transaction_type === "credit";
          return (
            <div
              className={`font-semibold ${
                isCredit ? "text-green-500" : "text-red-500"
              }`}
            >
              {isCredit ? "+" : "-"}
              {convertCredit(row.credits)}
            </div>
          );
        },
      },
    ],
    [],
  );

  return columns;
};

export default Credit;
