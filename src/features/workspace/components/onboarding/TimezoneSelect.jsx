import { useTimezone } from "@/features/campaign/hooks/useTimezone";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/ui/select";
import { Label } from "@/shared/ui/label";
import { Controller } from "react-hook-form";

const TimezoneSelect = ({ control, name, label }) => {
  const { timezoneOffsets } = useTimezone();

  return (
    <div className="space-y-2">
      <Label>{label || "Timezone"}</Label>
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <Select onValueChange={field.onChange} defaultValue={field.value}>
            <SelectTrigger className="w-full">
              <SelectValue placeholder="Select timezone" />
            </SelectTrigger>
            <SelectContent>
              {timezoneOffsets.map(({ timezone, offset }) => (
                <SelectItem key={timezone} value={timezone}>
                  {`(${offset}) ${timezone}`}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      />
    </div>
  );
};

export default TimezoneSelect;
