import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/shared/ui/collapsible";
import { ChevronDown, ChevronUp, Wrench } from "lucide-react";

const formatResult = (value) => {
  if (typeof value === "string") {
    const trimmed = value.trim();
    const first = trimmed[0];
    if (first === "[" || first === "{") {
      try {
        return JSON.stringify(JSON.parse(trimmed), null, 2);
      } catch {
        return value;
      }
    }
    return value;
  }
  return JSON.stringify(value, null, 2);
};

const ToolCallComponent = ({ toolCall, toolResult, isOpen, onToggle }) => {
  const functionName =
    toolCall?.toolCalls?.[0]?.function?.name || "Unknown Function";
  const requestContent = toolCall?.toolCalls?.[0]?.function?.arguments || "";
  const resultText = toolResult?.result || "No result";
  const requestTime = toolCall?.time;

  const elapsedTimeSec =
    requestTime && toolResult?.time
      ? ((toolResult.time - requestTime) / 1000).toFixed(2)
      : null;

  return (
    <div className="flex justify-center">
      <div className="w-fit min-w-[40%] max-w-md rounded-xl border border-emerald-500/25 bg-emerald-500/8 px-3 py-2">
        <Collapsible open={isOpen} onOpenChange={onToggle}>
          <CollapsibleTrigger className="flex items-center justify-between w-full text-left gap-2">
            <div className="flex items-center gap-2">
              <Wrench className="h-3.5 w-3.5 text-emerald-500" />
              <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400">
                {functionName}
              </span>
            </div>
            {isOpen ? (
              <ChevronUp className="h-3 w-3 text-muted-foreground" />
            ) : (
              <ChevronDown className="h-3 w-3 text-muted-foreground" />
            )}
          </CollapsibleTrigger>

          <CollapsibleContent className="mt-2 space-y-2">
            {requestContent && (
              <div className="rounded-lg bg-muted/60 px-3 py-2">
                <p className="text-[11px] font-medium text-muted-foreground mb-1">
                  Request
                </p>
                <div className="max-h-36 overflow-y-auto">
                  <pre className="text-xs text-foreground whitespace-pre-wrap break-words font-mono">
                    {formatResult(requestContent)}
                  </pre>
                </div>
              </div>
            )}

            <div className="rounded-lg bg-muted/60 px-3 py-2">
              {elapsedTimeSec && (
                <p className="text-[11px] font-medium text-muted-foreground mb-1">
                  Response · {elapsedTimeSec}s
                </p>
              )}
              {!elapsedTimeSec && (
                <p className="text-[11px] font-medium text-muted-foreground mb-1">
                  Response
                </p>
              )}
              <div className="max-h-36 overflow-y-auto">
                <pre className="text-xs text-foreground whitespace-pre-wrap break-words font-mono">
                  {formatResult(resultText)}
                </pre>
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </div>
  );
};

export default ToolCallComponent;
