import { useFileAttachContext } from "@/features/whatsappAssistant/contexts/FileAttachContext";
import { AlertCircle, X } from "lucide-react";

export const UploadProgressBar = () => {
  const { uploading, uploadProgress } = useFileAttachContext();
  if (!uploading || uploadProgress <= 0) return null;

  return (
    <div className="mb-2">
      <div className="flex items-center justify-between mb-1">
        <span className="text-[11px] font-medium text-muted-foreground">
          {uploadProgress >= 100 ? "Sent" : "Uploading..."}
        </span>
        <span className="text-[11px] font-medium text-muted-foreground">
          {Math.round(Math.min(uploadProgress, 100))}%
        </span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden bg-muted">
        <div
          className="h-full rounded-full bg-primary transition-all"
          style={{ width: `${Math.min(uploadProgress, 100)}%` }}
        />
      </div>
    </div>
  );
};

export const SizeErrorBanner = () => {
  const { sizeError, setSizeError } = useFileAttachContext();
  if (!sizeError) return null;

  return (
    <div className="mb-2 flex items-center gap-2 px-3 py-2 rounded-xl text-xs bg-destructive/10 border border-destructive/30 text-destructive">
      <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
      <span>{sizeError}</span>
      <button
        onClick={() => setSizeError(null)}
        className="ml-auto flex-shrink-0"
      >
        <X className="w-3 h-3" />
      </button>
    </div>
  );
};
