import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/shared/ui/select";
import { Activity } from "lucide-react";
import { statusOptions } from "@/features/callLogs/utils/constants";
import { Label } from "@/shared/ui/label";

export const StatusFilter = ({ filters, onFilterChange, label = "Status" }) => {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Select
        value={filters.status}
        onValueChange={(value) =>
          onFilterChange("status", value === "clear" ? "" : value)
        }
      >
        <SelectTrigger className="cursor-pointer w-full">
          <div className="flex items-center gap-2">
            <Activity className="h-4 w-4" />
            {(!filters.status || filters.status.length === 0) && (
              <span className="text-muted-foreground">Status</span>
            )}
            {filters.status && (
              <span>
                {
                  statusOptions.find((opt) => opt.value === filters.status)
                    ?.label
                }
              </span>
            )}
          </div>
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="clear">Clear Selection</SelectItem>
          {statusOptions?.map((option) => (
            <SelectItem key={option.value} value={option.value} className="">
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
