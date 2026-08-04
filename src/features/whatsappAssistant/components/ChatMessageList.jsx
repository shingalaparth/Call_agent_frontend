import MediaAttachment from "@/features/whatsappAssistant/components/MediaAttachment";
import TemplateMessage from "@/features/whatsappAssistant/components/TemplateMessage";
import { getChatDateLabel } from "@/features/whatsappAssistant/utils/constants";
import { Bot, Check, Loader2, User } from "lucide-react";
import { Fragment } from "react";

// userSide="right" → playground (we send as user, bot replies on left)
// userSide="left"  → session view (customer on left, we/bot reply on right)
const ChatMessageList = ({ messages = [], waitingReply = false, userSide = "right" }) => (
  <div className="space-y-3 py-5 px-5">
    {messages.map((msg, index) => {
      const currentLabel = getChatDateLabel(msg.created_at);
      const prevLabel = index > 0 ? getChatDateLabel(messages[index - 1].created_at) : null;
      const showDate = currentLabel && (index === 0 || currentLabel !== prevLabel);
      const isUser = msg.role === "user";
      const onRight = userSide === "right" ? isUser : !isUser;
      return (
        <Fragment key={msg._id || msg.id || index}>
          {showDate && (
            <div className="sticky top-0 z-10 flex justify-center my-3 py-2 bg-background">
              <span className="text-xs font-medium px-3 py-1 rounded-full border border-border bg-card text-muted-foreground">
                {currentLabel}
              </span>
            </div>
          )}
          <div className={`flex gap-2.5 ${onRight ? "flex-row-reverse" : "flex-row"}`}>
            <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-1 ${isUser ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
              {isUser ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
            </div>
            <div className={`flex max-w-[68%] ${onRight ? "justify-end" : "justify-start"}`}>
              <div className={msg.template ? "w-fit max-w-full" : `w-fit max-w-full px-4 py-2.5 rounded-2xl ${isUser ? "bg-primary/10 border border-primary/30" : "bg-card border border-border"}`}>
                {Array.isArray(msg.media) && msg.media.length > 0 && (
                  <div className={`mb-2 grid gap-2 ${msg.media.length === 1 ? "grid-cols-1" : "grid-cols-2"}`}>
                    {msg.media.map((url, idx) => <MediaAttachment key={idx} url={url} idx={idx} />)}
                  </div>
                )}
                {msg.template ? (
                  <TemplateMessage template={msg.template} message={msg.message} />
                ) : (
                  msg.message && !/^\[(Image|Video|Document|Audio)\]$/i.test(msg.message.trim()) && (
                    <p className="text-sm whitespace-pre-wrap break-words text-foreground">{msg.message}</p>
                  )
                )}
                <div className="flex items-center justify-end gap-1 mt-1">
                  <span className="text-[10px] text-muted-foreground">
                    {new Date(msg.created_at).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </span>
                  {isUser && msg.status === "sent" && (
                    <span className="flex items-center gap-0.5 text-muted-foreground">
                      <Check className="w-3 h-3" />
                    </span>
                  )}
                  {isUser && msg.status === "sending" && (
                    <Loader2 className="w-3 h-3 animate-spin text-muted-foreground" />
                  )}
                </div>
              </div>
            </div>
          </div>
        </Fragment>
      );
    })}

    {waitingReply && (
      <div className="flex flex-row gap-2.5">
        <div className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 mt-1 bg-muted text-muted-foreground">
          <Bot className="w-3.5 h-3.5" />
        </div>
        <div className="w-fit px-4 py-3 rounded-2xl bg-card border border-border">
          <div className="flex items-center gap-1.5">
            {[0, 150, 300].map((delay) => (
              <span
                key={delay}
                className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce"
                style={{ animationDelay: `${delay}ms` }}
              />
            ))}
          </div>
        </div>
      </div>
    )}
  </div>
);

export default ChatMessageList;
