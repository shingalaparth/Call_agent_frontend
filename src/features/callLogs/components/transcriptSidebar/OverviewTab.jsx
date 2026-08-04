import TranscriptTab from "@/features/callLogs/components/transcriptSidebar/TranscriptTab";
import { FileText } from "lucide-react";

const OverviewTab = ({ summary, transcript }) => {
  if (!summary && !transcript?.length) {
    return (
      <div className="text-center py-16 text-muted-foreground">
        <FileText className="w-10 h-10 mx-auto mb-3 opacity-30" />
        <p className="text-sm">No call details available</p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {summary && (
        <div className="rounded-xl border border-border overflow-hidden">
          <div className="px-4 py-2.5 bg-muted/40 border-b border-border">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
              Summary
            </p>
          </div>
          <div className="px-4 py-3">
            <p className="text-sm leading-relaxed text-foreground">{summary}</p>
          </div>
        </div>
      )}

      <TranscriptTab transcript={transcript} />
    </div>
  );
};

export default OverviewTab;
