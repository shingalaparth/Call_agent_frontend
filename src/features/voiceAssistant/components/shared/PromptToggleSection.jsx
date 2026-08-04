import { Label } from "@/shared/ui/label";
import { Switch } from "@/shared/ui/switch";
import { Textarea } from "@/shared/ui/textarea";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/shared/ui/tooltip";
import { Info } from "lucide-react";

const PromptToggleSection = ({
  title,
  description,
  enabled,
  onEnabledChange,
  value,
  onChange,
  placeholder,
  label = "Prompt",
  error,
}) => {
  return (
    <div className="border border-border/50 rounded-lg bg-muted/20 overflow-hidden">
      {/* Header row */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-border/50">
        <div className="flex items-center gap-2">
          <span className="font-medium text-foreground text-sm">{title}</span>
          {description && (
            <TooltipProvider delayDuration={200}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Info className="h-3.5 w-3.5 text-muted-foreground cursor-help shrink-0" />
                </TooltipTrigger>
                <TooltipContent side="top" className="max-w-xs text-xs">
                  {description}
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          )}
        </div>
        <Switch checked={!!enabled} onCheckedChange={onEnabledChange} />
      </div>

      {/* Textarea (shown when enabled) */}
      {enabled && (
        <div className="p-4 space-y-1.5">
          <Label className="text-sm font-medium text-foreground">{label}</Label>
          <Textarea
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            rows={3}
            className="resize-none"
          />
          {error && <p className="text-xs text-destructive">{error}</p>}
        </div>
      )}
    </div>
  );
};

export default PromptToggleSection;
