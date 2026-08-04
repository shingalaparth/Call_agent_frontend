import AttachPopup from "@/features/whatsappAssistant/components/AttachPopup";
import ChatHeaderMenu from "@/features/whatsappAssistant/components/ChatHeaderMenu";
import {
  SizeErrorBanner,
  UploadProgressBar,
} from "@/features/whatsappAssistant/components/ChatInputExtras";
import ChatMessageList from "@/features/whatsappAssistant/components/ChatMessageList";
import FilePreviewStrip from "@/features/whatsappAssistant/components/FilePreviewStrip";
import RefreshButton from "@/features/whatsappAssistant/components/RefreshButton";
import SendTemplateModal from "@/features/whatsappAssistant/components/SendTemplateModal";
import { FileAttachContext } from "@/features/whatsappAssistant/contexts/FileAttachContext";
import { useFileAttach } from "@/features/whatsappAssistant/hooks/useFileAttach";
import { fetchWhatsappChatHistoryAPI } from "@/features/whatsappAssistant/store/whatsappAssistantSlice";
import { Button } from "@/shared/ui/button";
import {
  ArrowLeft,
  ChevronDown,
  LayoutTemplate,
  Loader2,
  MessageCircle,
  Send,
  User,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";

/* ── Skeleton ── */
const ChatSkeleton = () => (
  <div className="space-y-4 py-5 px-5 animate-pulse">
    {[1, 2, 3, 4].map((i) => (
      <div
        key={i}
        className={`flex gap-2.5 ${i % 2 === 0 ? "flex-row-reverse" : ""}`}
      >
        <div className="w-7 h-7 rounded-full flex-shrink-0 bg-muted" />
        <div
          className={`w-52 h-16 rounded-2xl bg-muted ${
            i % 2 === 0 ? "ml-auto" : ""
          }`}
        />
      </div>
    ))}
  </div>
);

/* ── Main component ── */
const ChatPanel = ({
  assistant,
  selectedSession,
  chatHistory,
  loadingHistory,
  sending,
  onSend,
  onClearChat,
  onRefreshSession,
  onBack,
  mobileVisible = false,
}) => {
  const dispatch = useDispatch();
  const attach = useFileAttach();

  const [messageText, setMessageText] = useState("");
  const [showScrollBtn, setShowScrollBtn] = useState(false);
  const [templateModalOpen, setTemplateModalOpen] = useState(false);

  const chatContainerRef = useRef(null);
  const textareaRef = useRef(null);

  /* Scroll to bottom on new messages */
  useEffect(() => {
    chatContainerRef.current?.scrollTo({
      top: chatContainerRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [chatHistory]);

  const handleScroll = () => {
    const el = chatContainerRef.current;
    if (!el) return;
    setShowScrollBtn(
      el.scrollHeight - el.scrollTop - el.clientHeight > 120 &&
        chatHistory.length > 5,
    );
  };

  /* ── Send message ── */
  const handleSend = async () => {
    const text = messageText.trim();
    if (
      (!text && attach.selectedFiles.length === 0) ||
      sending ||
      attach.uploading
    )
      return;

    const hasFiles = attach.selectedFiles.length > 0;
    if (hasFiles) attach.startUpload();

    const { mediaBytes, mediaNames } = await attach.buildMediaPayload(
      hasFiles ? attach.setUploadProgress : undefined,
    );

    attach.clearFiles();
    if (textareaRef.current) textareaRef.current.style.height = "40px";

    const ok = await onSend(text, mediaBytes, mediaNames);
    if (hasFiles) attach.finishUpload();
    if (ok) {
      setMessageText("");
      textareaRef.current?.focus();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  /* ── No session ── */
  if (!selectedSession) {
    return (
      <div className="flex-1 hidden md:flex flex-col items-center justify-center text-center p-8 bg-background">
        <div className="w-20 h-20 rounded-3xl flex items-center justify-center mb-5 bg-primary/10 border border-primary/30">
          <MessageCircle className="w-10 h-10 text-primary opacity-45" />
        </div>
        <h4 className="text-lg font-bold mb-2 text-foreground">
          Select a session
        </h4>
        <p className="text-sm max-w-xs text-muted-foreground">
          Choose a session from the list to view its chat history
        </p>
      </div>
    );
  }

  const isBusy = sending || attach.uploading;

  return (
    <FileAttachContext.Provider value={attach}>
      <div
        className={`flex-col overflow-hidden relative bg-background min-w-0 flex-1 ${
          mobileVisible ? "flex" : "hidden md:flex"
        }`}
      >
        {/* Header */}
        <div className="px-3 md:px-5 h-14 border-b border-border flex items-center gap-2 md:gap-3 flex-shrink-0 bg-card">
          {onBack && (
            <button
              onClick={onBack}
              className="md:hidden w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:bg-muted flex-shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}
          <div className="w-8 h-8 rounded-full flex items-center justify-center bg-muted border border-border flex-shrink-0">
            <User className="w-4 h-4 text-muted-foreground" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold text-foreground">
              {selectedSession.to_number}
            </p>
            {selectedSession.stage && (
              <p className="text-[11px] text-muted-foreground">
                Stage: {selectedSession.stage}
              </p>
            )}
          </div>
          {onRefreshSession && <RefreshButton onRefresh={onRefreshSession} />}
          <ChatHeaderMenu
            onClearChat={onClearChat}
            disabled={!chatHistory?.length}
          />
        </div>

        {/* Messages */}
        <div
          ref={chatContainerRef}
          className="flex-1 overflow-y-auto relative"
          onScroll={handleScroll}
        >
          {loadingHistory ? (
            <ChatSkeleton />
          ) : chatHistory.length > 0 ? (
            <ChatMessageList messages={chatHistory} userSide="left" />
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center px-4">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 bg-muted">
                <MessageCircle className="w-8 h-8 text-muted-foreground opacity-40" />
              </div>
              <p className="text-base font-semibold text-foreground">
                No messages
              </p>
              <p className="text-sm mt-1 text-muted-foreground">
                No chat history found for this session
              </p>
            </div>
          )}
          {showScrollBtn && (
            <button
              onClick={() =>
                chatContainerRef.current?.scrollTo({
                  top: chatContainerRef.current.scrollHeight,
                  behavior: "smooth",
                })
              }
              className="absolute bottom-4 right-4 w-10 h-10 rounded-full flex items-center justify-center shadow-lg z-20 bg-card border border-border text-muted-foreground hover:bg-muted transition-colors"
            >
              <ChevronDown className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Input area */}
        <div className="border-t border-border bg-card flex-shrink-0 h-16">
          <UploadProgressBar />
          <SizeErrorBanner />
          <FilePreviewStrip />

          {/* Compose row */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2 h-full px-3 md:px-5"
          >
            <AttachPopup />

            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={() => setTemplateModalOpen(true)}
              className="h-8 w-8 rounded-full shrink-0"
              title="Send template message"
            >
              <LayoutTemplate className="w-4 h-4" />
            </Button>

            <div className="flex-1 relative rounded-2xl border border-border bg-background overflow-hidden">
              <textarea
                ref={textareaRef}
                rows={1}
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                onKeyDown={handleKeyDown}
                onPaste={attach.handlePaste}
                onInput={(e) => {
                  e.target.style.height = "auto";
                  e.target.style.height = `${Math.min(
                    e.target.scrollHeight,
                    120,
                  )}px`;
                }}
                disabled={isBusy}
                placeholder="Type a message..."
                className="w-full bg-transparent border-none outline-none resize-none pl-4 pr-12 py-2.5 text-sm text-foreground placeholder:text-muted-foreground disabled:opacity-50"
                style={{ maxHeight: "120px", minHeight: "40px" }}
              />
              <button
                type="submit"
                disabled={
                  (!messageText.trim() && attach.selectedFiles.length === 0) ||
                  isBusy
                }
                className="absolute right-1.5 bottom-1.5 h-8 w-8 rounded-full flex items-center justify-center bg-primary text-primary-foreground transition-all disabled:opacity-30"
              >
                {isBusy ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </button>
            </div>

            {/* Hidden file inputs */}
            <input
              ref={attach.documentInputRef}
              type="file"
              className="hidden"
              accept=".pdf,.doc,.docx,.txt,.xls,.xlsx,.ppt,.pptx"
              onChange={attach.handleFileChange}
            />
            <input
              ref={attach.mediaInputRef}
              type="file"
              className="hidden"
              accept="image/*,video/*"
              multiple
              onChange={attach.handleFileChange}
            />
            <input
              ref={attach.audioInputRef}
              type="file"
              className="hidden"
              accept="audio/*"
              onChange={attach.handleFileChange}
            />
          </form>
        </div>

        <SendTemplateModal
          assistant={assistant}
          toNumber={selectedSession.to_number}
          open={templateModalOpen}
          onClose={() => setTemplateModalOpen(false)}
          onSent={() =>
            dispatch(fetchWhatsappChatHistoryAPI(selectedSession._id))
          }
        />
      </div>
    </FileAttachContext.Provider>
  );
};

export default ChatPanel;
