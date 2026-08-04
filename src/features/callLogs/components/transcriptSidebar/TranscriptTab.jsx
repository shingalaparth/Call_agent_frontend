import ToolCallComponent from "@/features/callLogs/components/transcriptSidebar/ToolCallComponent";
import { Bot, MessageSquare, User } from "lucide-react";
import { useState } from "react";

const TranscriptSection = ({ transcript }) => {
  const [openToolCalls, setOpenToolCalls] = useState(new Set());

  const buildToolCallResultMap = (items) => {
    const map = new Map();
    for (let i = items.length - 1; i >= 0; i--) {
      const t = items[i];
      if (t.role === "tool_call_result" && t.toolCallId && !map.has(t.toolCallId)) {
        map.set(t.toolCallId, t);
      }
    }
    return map;
  };

  const resultById = buildToolCallResultMap(transcript);

  const processedTranscript = transcript.map((item) => {
    if (item.role === "tool_calls") {
      const toolCallId = item.toolCalls?.[0]?.id;
      const matchingResult = toolCallId ? resultById.get(toolCallId) : undefined;
      return { ...item, matchingResult, hasResult: !!matchingResult };
    }
    return item;
  });

  const toggleToolCall = (toolCallId) => {
    const next = new Set(openToolCalls);
    if (next.has(toolCallId)) {
      next.delete(toolCallId);
    } else {
      next.add(toolCallId);
    }
    setOpenToolCalls(next);
  };

  return (
    <div className="space-y-3">
      {processedTranscript.map((item, index) => {
        if (item.role === "tool_call_result") return null;

        if (item.role === "tool_calls") {
          const toolCallId = item.toolCalls?.[0]?.id;
          return (
            <ToolCallComponent
              key={toolCallId ?? index}
              toolCall={item}
              toolResult={item.matchingResult}
              isOpen={openToolCalls.has(toolCallId)}
              onToggle={() => toggleToolCall(toolCallId)}
            />
          );
        }

        const isUser = item.role === "user";
        return (
          <div
            key={index}
            className={`flex ${isUser ? "justify-end" : "justify-start"} gap-2`}
          >
            {!isUser && (
              <div className="w-7 h-7 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <Bot className="w-3.5 h-3.5 text-primary" />
              </div>
            )}
            <div
              className={`rounded-2xl px-3.5 py-2.5 max-w-[76%] ${
                isUser
                  ? "bg-primary text-primary-foreground rounded-br-sm"
                  : "bg-muted rounded-bl-sm"
              }`}
            >
              <p className="text-sm leading-relaxed break-words">{item.message}</p>
            </div>
            {isUser && (
              <div className="w-7 h-7 bg-muted rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <User className="w-3.5 h-3.5" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

const TranscriptTab = ({ transcript }) => {
  if (!transcript?.length) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        <MessageSquare className="w-10 h-10 mx-auto mb-3 opacity-30" />
        <p className="text-sm">No transcript available</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
        Transcript
      </p>
      <TranscriptSection transcript={transcript} />
    </div>
  );
};

export default TranscriptTab;
