import { useId } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { Label } from "@/shared/ui/label";
import { RefreshCw } from "lucide-react";

const options = [
  { label: "off", value: 0 },
  { label: "1 min", value: 1 },
  { label: "2 min", value: 2 },
  { label: "5 min", value: 5 },
  { label: "10 min", value: 10 },
  { label: "30 min", value: 30 },
];

const RefreshIntervalDropdown = ({
  value,
  onChange,
  label = "Auto Refresh",
  className = "",
}) => {
  const labelId = useId();
  const compact = label === "";

  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      {compact ? (
        <RefreshCw className="h-3.5 w-3.5 text-muted-foreground flex-shrink-0 ml-3" />
      ) : label ? (
        <Label
          id={labelId}
          className="text-sm text-muted-foreground whitespace-nowrap"
        >
          {label}:
        </Label>
      ) : null}
      <Select
        value={value?.toString()}
        onValueChange={(val) => onChange(Number(val))}
      >
        <SelectTrigger
          className={
            compact
              ? "w-[80px] h-10 text-sm border-0 shadow-none bg-transparent focus:ring-0 px-1"
              : "w-[130px] h-9 text-sm"
          }
          aria-labelledby={labelId}
        >
          <SelectValue placeholder="off" />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt) => (
            <SelectItem key={opt.value} value={opt.value.toString()}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};

export default RefreshIntervalDropdown;
