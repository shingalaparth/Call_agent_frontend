import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { AlertCircle } from "lucide-react";
import { fetchCallHistoryFilters } from "@/features/campaign/store/campaignSlice";
import { Label } from "@/shared/ui/label";

export const EndedReasonFilter = ({
  filters,
  onFilterChange,
  label = "Ended Reason",
}) => {
  const dispatch = useDispatch();

  const {
    callFilters: { endedReasons = [], loading = false, error = null } = {},
  } = useSelector((state) => state.campaign || {});

  useEffect(() => {
    dispatch(fetchCallHistoryFilters());
  }, [dispatch]);

  const endedReasonOptions = useMemo(() => {
    if (Array.isArray(endedReasons)) {
      return endedReasons.map((reason) => ({
        value: reason,
        label: reason
          .split(/[-_\s]+/)
          .map((word) => word.charAt(0)?.toUpperCase() + word?.slice(1))
          .join(" "),
      }));
    }
    return [];
  }, [endedReasons]);

  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Select
        value={filters.endedReason || ""}
        onValueChange={(value) =>
          onFilterChange("endedReason", value === "clear" ? "" : value)
        }
        disabled={loading || error}
      >
        <SelectTrigger className="cursor-pointer w-full">
          <AlertCircle className="h-4 w-4 text-muted-foreground shrink-0" />
          <div className="flex-1 text-left">
            <SelectValue
              placeholder={
                loading
                  ? "Loading..."
                  : error
                  ? "Failed to load"
                  : "Select a reason"
              }
            />
          </div>
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="clear">Clear Selection</SelectItem>
          {error ? (
            <SelectItem disabled className="text-destructive">
              Failed to load reasons
            </SelectItem>
          ) : endedReasonOptions.length > 0 ? (
            endedReasonOptions.map((option) => (
              <SelectItem key={option.value} value={option.value}>
                {option.label}
              </SelectItem>
            ))
          ) : (
            <SelectItem disabled className="text-muted-foreground">
              No reasons available
            </SelectItem>
          )}
        </SelectContent>
      </Select>
    </div>
  );
};
