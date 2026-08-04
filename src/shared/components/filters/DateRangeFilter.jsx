import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/popover";
import { Button } from "@/shared/ui/button";
import { Calendar } from "@/shared/ui/calendar";
import { CalendarIcon } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { Label } from "@/shared/ui/label";
import { useState } from "react";

export const DateRangeFilter = ({
  filters,
  onFilterChange,
  label = "Date Range",
}) => {
  const [open, setOpen] = useState(false);

  const handleDateRangeChange = (range) => {
    onFilterChange("startDate", range?.from || null);
    onFilterChange("endDate", range?.to || null);
  };

  const formattedRange =
    filters.startDate && filters.endDate
      ? `${format(filters.startDate, "LLL dd, y")} - ${format(
          filters.endDate,
          "LLL dd, y"
        )}`
      : "Pick a date range";

  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            id="date-range"
            variant="outline"
            className={cn(
              "w-full justify-start text-left font-normal cursor-pointer",
              !filters.startDate && !filters.endDate && "text-muted-foreground"
            )}
          >
            <CalendarIcon className="h-4 w-4" />
            {formattedRange}
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-auto p-0 bg-popover border-border text-popover-foreground">
          <div className="p-3">
            <Calendar
              mode="range"
              selected={{
                from: filters.startDate,
                to: filters.endDate,
              }}
              onSelect={handleDateRangeChange}
              numberOfMonths={2}
              initialFocus
              className="text-popover-foreground"
            />

            <div className="flex justify-end gap-2 mt-3 pt-3 border-t border-border">
              <Button size="sm" onClick={() => setOpen(false)}>
                Done
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};
