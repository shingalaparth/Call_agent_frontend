import { useState } from "react";
import { Button } from "@/shared/ui/button";
import { Filter } from "lucide-react";
import VoiceAssistantFilter from "@/shared/components/filters/VoiceAssistantFilter";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/shared/ui/dialog";
import { Badge } from "@/shared/ui/badge";

const countActiveFilters = (filters) => {
  let count = 0;

  // Assistant
  if (filters.assistant) count++;

  return count;
};

export const CampaignListFiltersModal = ({
  filters,
  onFilterChange,
  onApplyFilters,
  onClearFilters,
  loading,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const activeFilterCount = countActiveFilters(filters);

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
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Filters</DialogTitle>
        </DialogHeader>

        <div className="grid gap-4 py-4">
          <VoiceAssistantFilter
            filters={filters}
            onFilterChange={onFilterChange}
          />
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
