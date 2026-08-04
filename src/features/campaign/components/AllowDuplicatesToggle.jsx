import { Info } from "lucide-react";
import { Label } from "@/shared/ui/label";
import { Switch } from "@/shared/ui/switch";

const AllowDuplicatesToggle = ({ checked, onCheckedChange }) => {
  return (
    <div className="flex items-center justify-between gap-4 rounded-lg border border-border p-4 bg-card">
      <div className="space-y-1">
        <Label htmlFor="allow-duplicates">Allow duplicate phone numbers</Label>

        <p className="text-xs text-yellow-500 flex items-center gap-1">
          <Info className="h-3.5 w-3.5" />
          If turned off, only the first occurrence will be used.
        </p>
      </div>

      <Switch
        id="allow-duplicates"
        checked={checked}
        onCheckedChange={onCheckedChange}
      />
    </div>
  );
};

export default AllowDuplicatesToggle;
