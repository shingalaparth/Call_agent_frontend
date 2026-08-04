import EmailTagInput from "@/shared/components/EmailTagInput";
import { Label } from "@/shared/ui/label";
import { Switch } from "@/shared/ui/switch";
import { Textarea } from "@/shared/ui/textarea";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/shared/ui/tooltip";
import { FileUp, Info, RefreshCw, X } from "lucide-react";
import { useRef } from "react";
import toast from "react-hot-toast";

const EmailIntegrationSection = ({
  enabled,
  onEnabledChange,
  prompt,
  onPromptChange,
  htmlTemplate,
  onHtmlTemplateChange,
  to = [],
  onToChange,
  cc = [],
  onCcChange,
}) => {
  const fileInputRef = useRef(null);

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1 * 1024 * 1024) {
      toast.error("HTML file must be under 1 MB");
      e.target.value = "";
      return;
    }
    if (!file.name.endsWith(".html")) {
      toast.error("Only .html files are allowed");
      e.target.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => onHtmlTemplateChange(ev.target.result);
    reader.readAsText(file);
    e.target.value = "";
  };

  return (
    <div className="border border-border/50 rounded-lg bg-muted/20 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-3 border-b border-border/50">
        <div className="flex items-center gap-2">
          <span className="font-medium text-foreground text-sm">Email Integration</span>
          <TooltipProvider delayDuration={200}>
            <Tooltip>
              <TooltipTrigger asChild>
                <Info className="h-3.5 w-3.5 text-muted-foreground cursor-help shrink-0" />
              </TooltipTrigger>
              <TooltipContent side="top" className="max-w-xs text-xs">
                Enable automatic email forwarding after each call.
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        <Switch checked={!!enabled} onCheckedChange={onEnabledChange} />
      </div>

      {enabled && (
        <div className="p-4 space-y-3">
          <EmailTagInput label="To" required emails={to} onChange={onToChange} />
          <EmailTagInput label="CC" emails={cc} onChange={onCcChange} />

          {/* HTML Template */}
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-foreground">HTML Template</Label>
            <input
              ref={fileInputRef}
              type="file"
              accept=".html"
              className="hidden"
              onChange={handleFileUpload}
            />
            {htmlTemplate ? (
              <div className="flex items-center gap-2 rounded-md border border-border bg-muted/40 px-3 py-2">
                <FileUp className="h-4 w-4 text-muted-foreground shrink-0" />
                <span className="text-sm text-foreground flex-1">HTML template uploaded</span>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                >
                  <RefreshCw className="h-3 w-3" />
                  Replace
                </button>
                <button
                  type="button"
                  onClick={() => onHtmlTemplateChange("")}
                  className="text-destructive hover:text-destructive/80 transition-colors ml-1"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex w-full items-center gap-2 rounded-md border border-dashed border-border px-3 py-2.5 text-sm text-muted-foreground hover:border-foreground/40 hover:text-foreground transition-colors"
              >
                <FileUp className="h-4 w-4 shrink-0" />
                Upload .html file
              </button>
            )}
          </div>

          {/* Email Prompt */}
          <div className="space-y-1.5">
            <Label className="text-sm font-medium text-foreground">Email Prompt</Label>
            <Textarea
              value={prompt || ""}
              onChange={(e) => onPromptChange(e.target.value)}
              placeholder="Enter your custom email message here..."
              rows={3}
              className="resize-none"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default EmailIntegrationSection;
