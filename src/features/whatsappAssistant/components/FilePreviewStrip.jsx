import { useFileAttachContext } from "@/features/whatsappAssistant/contexts/FileAttachContext";
import {
  MAX_IMAGES,
  formatFileSize,
  isAudioFile,
  isImageFile,
  isPdfFile,
  isVideoFile,
} from "@/features/whatsappAssistant/utils/constants";
import { FileText, Mic, Plus, X } from "lucide-react";

const FilePreviewStrip = () => {
  const { selectedFiles, previewUrls, removeFile, mediaInputRef } =
    useFileAttachContext();

  if (!selectedFiles.length) return null;

  return (
    <div className="mb-2 flex gap-2 flex-wrap">
      {selectedFiles.map((file, index) => (
        <div key={index} className="relative w-16 h-16">
          {isImageFile(file) ? (
            <img
              src={previewUrls[index]}
              alt="preview"
              className="w-full h-full object-cover rounded-xl border border-border"
            />
          ) : isVideoFile(file) ? (
            <video
              src={previewUrls[index]}
              className="w-full h-full object-cover rounded-xl border border-border"
            />
          ) : isPdfFile(file) ? (
            <div className="w-full h-full rounded-xl border border-border bg-indigo-500/10 flex flex-col items-center justify-center gap-1">
              <FileText className="w-6 h-6 text-indigo-500" />
              <span className="text-[9px] font-medium text-indigo-500">
                PDF
              </span>
            </div>
          ) : isAudioFile(file) ? (
            <div className="w-full h-full rounded-xl border border-border bg-orange-500/10 flex flex-col items-center justify-center gap-1">
              <Mic className="w-6 h-6 text-orange-500" />
              <span className="text-[9px] font-medium text-orange-500">
                Audio
              </span>
            </div>
          ) : (
            <div className="w-full h-full rounded-xl border border-border bg-muted flex flex-col items-center justify-center gap-1">
              <FileText className="w-6 h-6 text-muted-foreground" />
              <span className="text-[9px] font-medium text-muted-foreground">
                Doc
              </span>
            </div>
          )}
          <button
            type="button"
            onClick={() => removeFile(index)}
            className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full flex items-center justify-center bg-destructive text-white"
          >
            <X className="w-3 h-3" />
          </button>
          <span
            className="absolute bottom-0.5 left-0.5 right-0.5 text-center text-[9px] font-medium px-1 py-0.5 rounded-lg"
            style={{ background: "rgba(0,0,0,0.6)", color: "#fff" }}
          >
            {formatFileSize(file.size)}
          </span>
        </div>
      ))}
      {selectedFiles.every(isImageFile) &&
        selectedFiles.length < MAX_IMAGES && (
          <button
            type="button"
            onClick={() => mediaInputRef.current?.click()}
            className="w-16 h-16 rounded-xl border-2 border-dashed border-border text-muted-foreground flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
          >
            <Plus className="w-5 h-5" />
          </button>
        )}
    </div>
  );
};

export default FilePreviewStrip;
