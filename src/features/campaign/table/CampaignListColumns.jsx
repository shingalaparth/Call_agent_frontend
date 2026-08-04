import { campaignStatusBadgeColor } from "@/features/campaign/utils/constants";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { formatDate } from "@/shared/utils/date";
import { useMemo } from "react";
import { FiTrash2 } from "react-icons/fi";

const CampaignListColumns = ({ onDelete }) => {
  const columns = useMemo(
    () => [
      {
        label: "Campaign Name",
        renderCell: (item) => (
          <div className="font-semibold capitalize">{item.campaign_name}</div>
        ),
      },
      {
        label: "Assistant",
        renderCell: (item) => (
          <div className="font-semibold">{item.assistant_id?.name || "-"}</div>
        ),
      },
      {
        label: "Status",
        renderCell: (item) => (
          <Badge
            className={`border ${
              campaignStatusBadgeColor[item.status] ||
              "bg-slate-500/20 text-slate-400 border-slate-500/30"
            }`}
          >
            {item.status || "-"}
          </Badge>
        ),
      },
      {
        label: "Is Running",
        renderCell: (item) => (
          <Badge
            className={`${
              item.is_running
                ? "bg-green-500/20 text-green-400 border-green-500/30"
                : "bg-slate-500/20 text-slate-400 border-slate-500/30"
            }`}
          >
            {item.is_running ? "True" : "False"}
          </Badge>
        ),
      },
      {
        label: "Total Phone",
        renderCell: (item) => (
          <div className="font-semibold">{item.phone_numbers_count || 0}</div>
        ),
      },
      {
        label: "Create Date",
        renderCell: (item) => (
          <div className="font-semibold">{formatDate(item.createdAt)}</div>
        ),
      },
      {
        label: "Actions",
        renderCell: (item) => (
          <Button
            size="icon"
            variant="ghost"
            className="text-destructive hover:text-red-600 rounded-full"
            onClick={(e) => {
              e.stopPropagation();
              e.preventDefault();
              onDelete(item);
            }}
          >
            <FiTrash2 className="h-4 w-4" />
          </Button>
        ),
      },
    ],
    [onDelete]
  );

  return columns;
};

export default CampaignListColumns;
