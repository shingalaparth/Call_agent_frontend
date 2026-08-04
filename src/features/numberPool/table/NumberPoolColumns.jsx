import {
  numberStatusBadgeColor,
  NUMBER_STATUS,
  formatCents,
} from "@/features/numberPool/utils/constants";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { formatDate } from "@/shared/utils/date";
import { useMemo } from "react";
import { FiTrash2 } from "react-icons/fi";

const NumberPoolColumns = ({ onRelease }) => {
  const columns = useMemo(
    () => [
      {
        label: "Phone Number",
        renderCell: (item) => (
          <div className="font-semibold font-mono">{item.number}</div>
        ),
      },
      {
        label: "Provider",
        renderCell: (item) => (
          <div className="capitalize">{item.provider || "-"}</div>
        ),
      },
      {
        label: "Country",
        renderCell: (item) => (
          <div className="uppercase">{item.countryCode || "-"}</div>
        ),
      },
      {
        label: "Type",
        renderCell: (item) => (
          <div className="capitalize">{item.numberType || "local"}</div>
        ),
      },
      {
        label: "Monthly Rate",
        renderCell: (item) => <div>{formatCents(item.monthlyRateCents)}</div>,
      },
      {
        label: "Status",
        renderCell: (item) => (
          <Badge
            className={`border ${
              numberStatusBadgeColor[item.status] ||
              "bg-slate-500/20 text-slate-400 border-slate-500"
            }`}
          >
            {item.status || "-"}
          </Badge>
        ),
      },
      {
        label: "Purchased Date",
        renderCell: ({ createdAt }) => (
          <div>{createdAt ? formatDate(createdAt) : "-"}</div>
        ),
      },
      {
        label: "Actions",
        renderCell: (item) => {
          const canRelease = !!item._id && item.status === NUMBER_STATUS.active;
          return (
            <Button
              size="icon"
              variant="ghost"
              disabled={!canRelease}
              className="text-destructive hover:text-red-600 rounded-full disabled:opacity-40"
              onClick={(e) => {
                e.stopPropagation();
                e.preventDefault();
                if (canRelease) onRelease(item);
              }}
            >
              <FiTrash2 className="h-4 w-4" />
            </Button>
          );
        },
      },
    ],
    [onRelease],
  );

  return columns;
};

export default NumberPoolColumns;
