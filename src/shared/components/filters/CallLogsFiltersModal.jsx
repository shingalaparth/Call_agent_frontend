import { DateRangeFilter } from "@/shared/components/filters/DateRangeFilter";
import { DirectionFilter } from "@/shared/components/filters/DirectionFilter";
import { DurationFilter } from "@/shared/components/filters/DurationFilter";
import { EndedReasonFilter } from "@/shared/components/filters/EndedReasonFilter";
import { SingleDateFilter } from "@/shared/components/filters/SingleDateFilter";
import { StatusFilter } from "@/shared/components/filters/StatusFilter";
import { StructureDataFilter } from "@/shared/components/filters/StructureDataFilter";
import { SuccessEvaluationFilter } from "@/shared/components/filters/SuccessEvaluationFilter";
import VoiceAssistantFilter from "@/shared/components/filters/VoiceAssistantFilter";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/ui/dialog";
import { Filter } from "lucide-react";
import { useState } from "react";

const countActiveFilters = (filters) => {
  let count = 0;

  // Date range
  if (filters.startDate || filters.endDate) count++;

  // Duration
  if (filters.start_duration > 0 || filters.end_duration > 0) count++;

  // Status
  if (filters.status && filters.status.length > 0) count++;

  // Ended reason
  if (filters.endedReason) count++;

  // Assistant
  if (filters.assistant) count++;

  // Success evaluation
  if (
    filters.success_evaluation !== null &&
    filters.success_evaluation !== undefined
  )
    count++;

  // Direction
  if (filters.call_direction) count++;

  // Single date
  if (filters.singleDate) count++;

  // Structure filters
  if (filters.structureFilters && filters.structureFilters.length > 0) {
    count += filters.structureFilters.length;
  }

  return count;
};

export const CallLogsFiltersModal = ({
  filters,
  onFilterChange,
  onApplyFilters,
  onClearFilters,
  loading,
  showFilters = {
    dateRange: true,
    singleDate: true,
    duration: true,
    status: true,
    endedReason: true,
    assistant: true,
    structure: true,
    successEvaluation: true,
    callDirection: true,
  },
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const activeFilterCount = countActiveFilters(filters);

  const handleFilterChange = (key, value) => {
    if ((key === "startDate" || key === "endDate") && value) {
      // Clear single date when date range is set
      onFilterChange("singleDate", null);
      onFilterChange("singleDateTime", "");
    } else if (key === "singleDate" && value) {
      onFilterChange("startDate", null);
      onFilterChange("endDate", null);
    } else if (key === "singleDate" && !value) {
      onFilterChange("singleStartTime", "");
      onFilterChange("singleEndTime", "");
    }
    onFilterChange(key, value);
  };

  const handleApply = () => {
    onApplyFilters();
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2">
          <Filter className="h-4 w-4" />
          Filters
          {activeFilterCount > 0 && (
            <Badge className="ml-1 h-5 min-w-5 rounded-full px-1.5">
              {activeFilterCount}
            </Badge>
          )}
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Filters</DialogTitle>
        </DialogHeader>

        <div className="grid gap-6 py-4">
          {/* Primary Filters */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {showFilters.dateRange && (
              <DateRangeFilter
                filters={filters}
                onFilterChange={handleFilterChange}
              />
            )}

            {showFilters.duration && (
              <DurationFilter
                filters={filters}
                onFilterChange={handleFilterChange}
              />
            )}

            {showFilters.assistant && (
              <VoiceAssistantFilter
                filters={filters}
                onFilterChange={handleFilterChange}
              />
            )}

            {showFilters.endedReason && (
              <EndedReasonFilter
                filters={filters}
                onFilterChange={handleFilterChange}
              />
            )}

            {showFilters.status && (
              <StatusFilter
                filters={filters}
                onFilterChange={handleFilterChange}
              />
            )}

            {showFilters.successEvaluation && (
              <SuccessEvaluationFilter
                filters={filters}
                onFilterChange={handleFilterChange}
              />
            )}

            {showFilters.callDirection && (
              <DirectionFilter
                filters={filters}
                onFilterChange={handleFilterChange}
              />
            )}

            {showFilters.singleDate && (
              <SingleDateFilter
                filters={filters}
                onFilterChange={handleFilterChange}
              />
            )}
          </div>

          {/* Structured Data Filters */}
          {showFilters.structure && (
            <div className="border-t pt-4">
              <StructureDataFilter
                filters={filters}
                onFilterChange={handleFilterChange}
              />
            </div>
          )}
        </div>

        <DialogFooter>
          <Button onClick={onClearFilters} variant="outline" disabled={loading}>
            Clear Filters
          </Button>
          <Button onClick={handleApply} disabled={loading}>
            Apply Filters
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
