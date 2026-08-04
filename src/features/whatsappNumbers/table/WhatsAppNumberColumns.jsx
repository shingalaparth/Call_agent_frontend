import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import ShowToolTip from "@/shared/components/ShowToolTip";
import { formatDate } from "@/shared/utils/date";
import { useMemo } from "react";
import { FiEdit2, FiTrash2 } from "react-icons/fi";

const statusColor = {
  connected: "bg-green-500/20 text-green-500 border-green-500/30",
  pending: "bg-yellow-500/20 text-yellow-500 border-yellow-500/30",
};

const WhatsAppNumberColumns = ({ onEdit, onDelete }) => {
  const columns = useMemo(
    () => [
      {
        label: "Phone Number",
        renderCell: (item) => (
          <div className="font-semibold font-mono">
            {item.phoneNumber || "-"}
          </div>
        ),
      },
      {
        label: "Display Name",
        renderCell: (item) => <div>{item.displayName || "-"}</div>,
      },
      {
        label: "Name Status",
        renderCell: (item) => {
          const raw = item.nameStatus || "-";
          const formatted = raw.replace(/_/g, " ");
          return (
            <ShowToolTip tooltipContent={formatted} side="top">
              <Badge className="border capitalize bg-slate-500/20 text-slate-400 border-slate-500 max-w-[140px] truncate block cursor-default">
                {formatted}
              </Badge>
            </ShowToolTip>
          );
        },
      },
      {
        label: "Status",
        renderCell: (item) => (
          <Badge
            className={`border capitalize ${
              statusColor[item.status] ||
              "bg-slate-500/20 text-slate-400 border-slate-500"
            }`}
          >
            {item.status || "-"}
          </Badge>
        ),
      },
      {
        label: "Added On",
        renderCell: (item) => (
          <div>{item.createdAt ? formatDate(item.createdAt) : "-"}</div>
        ),
      },
      {
        label: "Actions",
        renderCell: (item) => (
          <div className="flex items-center gap-1">
            <Button
              size="icon"
              variant="ghost"
              className="rounded-full text-muted-foreground hover:text-foreground"
              onClick={(e) => {
                e.stopPropagation();
                onEdit(item);
              }}
            >
              <FiEdit2 className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="rounded-full text-destructive hover:text-red-600"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(item);
              }}
            >
              <FiTrash2 className="h-4 w-4" />
            </Button>
          </div>
        ),
      },
    ],
    [onEdit, onDelete],
  );

  return columns;
};

export default WhatsAppNumberColumns;
