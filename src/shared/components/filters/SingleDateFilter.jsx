import { cn } from "@/lib/utils";
import { Button } from "@/shared/ui/button";
import { Calendar } from "@/shared/ui/calendar";
import { Input } from "@/shared/ui/input";
import { Label } from "@/shared/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/popover";
import { format } from "date-fns";
import { CalendarIcon, Clock } from "lucide-react";
import { useState } from "react";

export const SingleDateFilter = ({
  filters,
  onFilterChange,
  label = "Single Date",
}) => {
  const [open, setOpen] = useState(false);
  const [timeError, setTimeError] = useState("");

  const handleDateSelect = (date) => {
    onFilterChange("singleDate", date || null);
    if (!date) {
      onFilterChange("singleStartTime", "");
      onFilterChange("singleEndTime", "");
      setTimeError("");
    }
  };

  const displayText = filters.singleDate
    ? `${format(filters.singleDate, "LLL dd, y")}${
        filters.singleStartTime || filters.singleEndTime
          ? ` · ${filters.singleStartTime || "00:00"} – ${
              filters.singleEndTime || "23:59"
            }`
          : ""
      }`
    : "Pick a date";

  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={cn(
              "w-full justify-start text-left font-normal cursor-pointer",
              !filters.singleDate && "text-muted-foreground",
            )}
          >
            <CalendarIcon className="h-4 w-4" />
            {displayText}
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-auto p-0 bg-popover border-border text-popover-foreground">
          <div className="p-3">
            <Calendar
              mode="single"
              selected={filters.singleDate}
              onSelect={handleDateSelect}
              initialFocus
              className="text-popover-foreground"
            />

            {filters.singleDate && (
              <div className="mt-3 pt-3 border-t border-border space-y-2">
                <Label className="flex items-center gap-1.5 text-sm">
                  <Clock className="h-3.5 w-3.5" />
                  Time Range
                </Label>
                <div className="grid grid-cols-2 gap-2">
                  <div className="space-y-1">
                    <Label className="text-xs text-muted-foreground">
                      Start Time
                    </Label>
                    <Input
                      type="time"
                      value={filters.singleStartTime || ""}
                      onChange={(e) => {
                        onFilterChange("singleStartTime", e.target.value);
                        if (filters.singleEndTime && e.target.value >= filters.singleEndTime)
                          setTimeError("Start time must be before end time");
                        else setTimeError("");
                      }}
                      onFocus={(e) =>
                        e.target.showPicker && e.target.showPicker()
                      }
                      onClick={(e) =>
                        e.target.showPicker && e.target.showPicker()
                      }
                      className="[color-scheme:dark] cursor-pointer"
                    />
                  </div>
                  <div className="space-y-1">
                    <Label className="text-xs text-muted-foreground">
                      End Time
                    </Label>
                    <Input
                      type="time"
                      value={filters.singleEndTime || ""}
                      onChange={(e) => {
                        onFilterChange("singleEndTime", e.target.value);
                        if (filters.singleStartTime && e.target.value <= filters.singleStartTime)
                          setTimeError("End time must be after start time");
                        else setTimeError("");
                      }}
                      onFocus={(e) =>
                        e.target.showPicker && e.target.showPicker()
                      }
                      onClick={(e) =>
                        e.target.showPicker && e.target.showPicker()
                      }
                      className="[color-scheme:dark] cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            )}

            {timeError && (
              <p className="text-xs text-destructive mt-2">{timeError}</p>
            )}

            <div className="flex justify-end gap-2 mt-3 pt-3 border-t border-border">
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  onFilterChange("singleDate", null);
                  onFilterChange("singleStartTime", "");
                  onFilterChange("singleEndTime", "");
                  setTimeError("");
                }}
              >
                Clear
              </Button>
              <Button size="sm" onClick={() => setOpen(false)} disabled={!!timeError}>
                Done
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};
