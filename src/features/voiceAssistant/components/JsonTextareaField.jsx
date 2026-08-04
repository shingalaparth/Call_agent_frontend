import { Button } from "@/shared/ui/button";
import { Label } from "@/shared/ui/label";
import { Textarea } from "@/shared/ui/textarea";
import { Wand2 } from "lucide-react";

const JsonTextareaField = ({
  label,
  value,
  onChange,
  placeholder,
  minHeight = "min-h-[200px]",
}) => {
  const prettify = () => {
    try {
      onChange(JSON.stringify(JSON.parse(value), null, 2));
    } catch {
      // invalid JSON, do nothing
    }
  };

  const isFlexGrow = minHeight === "flex-1";

  return (
    <div className={`flex flex-col gap-2 ${isFlexGrow ? "flex-1 min-h-0" : ""}`}>
      <div className="flex items-center justify-between">
        <Label>{label}</Label>
        <Button
          variant="ghost"
          size="sm"
          onClick={prettify}
          className="h-7 px-2 text-xs gap-1"
        >
          <Wand2 className="h-3 w-3" />
          Prettier
        </Button>
      </div>
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`font-mono text-sm resize-none ${isFlexGrow ? "flex-1 h-full" : minHeight}`}
      />
    </div>
  );
};

export default JsonTextareaField;
