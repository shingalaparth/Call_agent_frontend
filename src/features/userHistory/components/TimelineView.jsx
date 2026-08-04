import TranscriptSidebar from "@/features/callLogs/components/TranscriptSidebar";
import CallCard from "@/features/userHistory/components/CallCard";
import { formatDateTime } from "@/shared/utils/date";
import { Phone } from "lucide-react";
import { useState } from "react";

const TimelineView = ({ historyData }) => {
  const [selectedCallLogId, setSelectedCallLogId] = useState(null);

  return (
    <>
      <div className="space-y-0">
        {historyData.map((item, index) => {
          const isLast = index === historyData.length - 1;
          return (
            <div key={index} className="flex gap-4">
              {/* Left column: dot + connector line */}
              <div className="flex flex-col items-center flex-shrink-0">
                <div className="w-9 h-9 rounded-full bg-primary/10 border-2 border-background ring-1 ring-border flex items-center justify-center z-10">
                  <Phone className="w-4 h-4 text-primary" />
                </div>
                {!isLast && (
                  <div className="w-0.5 flex-1 bg-border mt-1 min-h-[24px]" />
                )}
              </div>

              {/* Right column: timestamp + call card */}
              <div className={`flex-1 min-w-0 ${isLast ? "" : "pb-6"}`}>
                <p className="text-xs text-muted-foreground mb-2 mt-1.5">
                  {item.createdAt ? formatDateTime(item.createdAt) : "Unknown date"}
                </p>
                <CallCard item={item} setSelectedCallLogId={setSelectedCallLogId} />
              </div>
            </div>
          );
        })}
      </div>

      {selectedCallLogId && (
        <TranscriptSidebar
          callLogId={selectedCallLogId}
          onClose={() => setSelectedCallLogId(null)}
        />
      )}
    </>
  );
};

export default TimelineView;
