import { Button } from "@/shared/ui/button";
import { ArrowDownUp, ArrowUpDown } from "lucide-react";

const SortToggleButton = ({ sort, onToggle }) => (
  <Button
    variant="outline"
    size="sm"
    onClick={onToggle}
    title={sort === "desc" ? "Newest first" : "Oldest first"}
  >
    {sort === "desc" ? (
      <ArrowDownUp className="h-3.5 w-3.5" />
    ) : (
      <ArrowUpDown className="h-3.5 w-3.5" />
    )}
    {sort === "desc" ? "Newest" : "Oldest"}
  </Button>
);

export default SortToggleButton;
