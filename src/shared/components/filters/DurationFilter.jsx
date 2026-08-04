import * as Slider from "@radix-ui/react-slider";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/popover";
import { Button } from "@/shared/ui/button";
import { Clock } from "lucide-react";
import { useState } from "react";
import { Label } from "@/shared/ui/label";

export const DurationFilter = ({
  filters,
  onFilterChange,
  label = "Duration",
}) => {
  const [range, setRange] = useState([
    Number(filters.start_duration) || 0,
    Number(filters.end_duration) || 300,
  ]);

  const handleSliderChange = ([from, to]) => {
    const safeFrom = from ?? 0;
    const safeTo = to ?? 300;

    setRange([safeFrom, safeTo]);
    onFilterChange("start_duration", safeFrom);
    onFilterChange("end_duration", safeTo);
  };

  const handleClearFilter = () => {
    setRange([0, 300]);
    onFilterChange("start_duration", "");
    onFilterChange("end_duration", "");
  };

  // Check if filters are actually set (not empty strings)
  const hasFilters = range[0] !== 0 || range[1] !== 300;

  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={`cursor-pointer w-full ${
              !hasFilters && "text-muted-foreground"
            } font-normal flex justify-start gap-2`}
          >
            <Clock className="h-4 w-4" />
            Duration
            {hasFilters && (
              <span className="text-xs bg-accent/20 text-accent-foreground px-1 rounded">
                {filters.start_duration || 0}-{filters.end_duration || 300}s
              </span>
            )}
          </Button>
        </PopoverTrigger>

        <PopoverContent className="w-80">
          <div className="grid gap-4">
            <div className="space-y-2">
              <h4 className="font-medium leading-none text-foreground">
                Duration Filter
              </h4>
              <p className="text-sm text-muted-foreground">
                Select a duration range in seconds
              </p>
            </div>

            {/* Slider with Tooltip */}
            <div className="relative pt-6">
              <Slider.Root
                className="relative flex items-center select-none touch-none w-full h-5"
                min={0}
                max={300}
                step={1}
                value={range}
                onValueChange={handleSliderChange}
              >
                <Slider.Track className="bg-muted relative grow rounded-full h-1">
                  <Slider.Range className="absolute bg-primary rounded-full h-full" />
                </Slider.Track>

                {range.map((val, i) => (
                  <Slider.Thumb
                    key={i}
                    className="relative block w-4 h-4 bg-primary rounded-full focus:outline-none"
                  >
                    <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-popover text-popover-foreground text-xs px-1.5 py-0.5 rounded shadow border border-border">
                      {val}s
                    </div>
                  </Slider.Thumb>
                ))}
              </Slider.Root>
            </div>

            {/* Clear selection Button */}
            <div className="flex justify-end">
              <Button
                variant="outline"
                size="sm"
                onClick={handleClearFilter}
                className=""
              >
                Clear Selection
              </Button>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
};
