import { Label } from "@/shared/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { CheckCircle } from "lucide-react";

export const SuccessEvaluationFilter = ({
  filters,
  onFilterChange,
  label = "Success Evaluation",
}) => {
  const handleChange = (val) => {
    if (val === "clear") {
      onFilterChange("success_evaluation", null);
    } else {
      onFilterChange("success_evaluation", val === "true");
    }
  };

  const value =
    filters.success_evaluation === null
      ? "clear"
      : filters.success_evaluation
      ? "true"
      : "false";

  return (
    <div className="space-y-2 w-full">
      <Label>{label}</Label>
      <div className="flex items-center gap-2 w-full">
        <Select value={value} onValueChange={handleChange}>
          <SelectTrigger id="success-evaluation-filter" className="w-full">
            <CheckCircle className="h-4 w-4 text-muted-foreground shrink-0" />
            <div className="flex-1 text-left">
              <SelectValue placeholder="Success Evaluation" />
            </div>
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="clear">Clear Selection</SelectItem>
            <SelectItem value="true">True</SelectItem>
            <SelectItem value="false">False</SelectItem>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
};
