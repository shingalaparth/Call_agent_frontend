import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { PhoneIncoming, PhoneOutgoing, ArrowLeftRight } from "lucide-react";
import { Label } from "@/shared/ui/label";

export const DirectionFilter = ({
  filters,
  onFilterChange,
  label = "Call Direction",
}) => {
  const handleChange = (val) => {
    onFilterChange("call_direction", val === "clear" ? null : val);
  };

  const value = filters.call_direction || "";

  const getIcon = () => {
    switch (filters.call_direction) {
      case "inbound":
        return (
          <PhoneIncoming className="h-4 w-4 text-muted-foreground shrink-0" />
        );
      case "outbound":
        return (
          <PhoneOutgoing className="h-4 w-4 text-muted-foreground shrink-0" />
        );
      default:
        return (
          <ArrowLeftRight className="h-4 w-4 text-muted-foreground shrink-0" />
        );
    }
  };

  return (
    <div className="space-y-2 w-full">
      <Label htmlFor="direction-filter">{label}</Label>

      <Select value={value} onValueChange={handleChange}>
        <SelectTrigger id="direction-filter" className="w-full gap-2">
          {!value && getIcon()}

          <div className="flex-1 text-left">
            <SelectValue placeholder="Call Direction" />
          </div>
        </SelectTrigger>

        <SelectContent>
          <SelectItem value="clear">Clear Selection</SelectItem>

          <SelectItem value="inbound">
            <div className="flex items-center gap-2">
              <PhoneIncoming className="h-4 w-4" />
              Inbound
            </div>
          </SelectItem>

          <SelectItem value="outbound">
            <div className="flex items-center gap-2">
              <PhoneOutgoing className="h-4 w-4" />
              Outbound
            </div>
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
};
