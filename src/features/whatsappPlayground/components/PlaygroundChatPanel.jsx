import { routes } from "@/app/routes/paths";
import AttachPopup from "@/features/whatsappAssistant/components/AttachPopup";
import ChatHeaderMenu from "@/features/whatsappAssistant/components/ChatHeaderMenu";
import {
  SizeErrorBanner,
  UploadProgressBar,
} from "@/features/whatsappAssistant/components/ChatInputExtras";
import ChatMessageList from "@/features/whatsappAssistant/components/ChatMessageList";
import FilePreviewStrip from "@/features/whatsappAssistant/components/FilePreviewStrip";
import RefreshButton from "@/features/whatsappAssistant/components/RefreshButton";
import StageBadge from "@/features/whatsappAssistant/components/StageBadge";
import { FileAttachContext } from "@/features/whatsappAssistant/contexts/FileAttachContext";
import { useFileAttach } from "@/features/whatsappAssistant/hooks/useFileAttach";
import {
  deleteWhatsappSessionHistoryAPI,
  fetchWhatsappSessionDetailsAPI,
} from "@/features/whatsappAssistant/store/whatsappAssistantSlice";
import {
  fetchPlaygroundHistoryAPI,
  sendPlaygroundMessageAPI,
} from "@/features/whatsappPlayground/store/whatsappPlaygroundSlice";
import { Button } from "@/shared/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/shared/ui/dropdown-menu";
import {
  Bot,
  ChevronDown,
  FlaskConical,
  Loader2,
  Plus,
  Send,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";

const POLL_INTERVAL = 10000;

/* ── Main ── */
const PlaygroundChatPanel = ({
  assistants = [],
  selectedAssistant,
  stages,
  onAssistantChange,
}) => {
  const dispatch = useDispatch();
  const sandboxSessionId = selectedAssistant?.defaultSession ?? null;
  const assistantPhone = selectedAssistant?.phoneNumber?.phoneNumber || "";

  const [messages, setMessages] = useState([]);
  const [messageText, setMessageText] = useState("");
  const [waitingReply, setWaitingReply] = useState(false);
  const [isClearing, setIsClearing] = useState(false);
  const [showScrollBtn, setShowScrollBtn] = useState(false);
  const [currentStage, setCurrentStage] = useState(null);

  const chatContainerRef = useRef(null);
  const textareaRef = useRef(null);
  const pollRef = useRef(null);
  const lastBotCountRef = useRef(0);

  const attach = useFileAttach();

  /* Scroll */
  const scrollToBottom = useCallback(() => {
    chatContainerRef.current?.scrollTo({
      top: chatContainerRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  const handleScroll = () => {
    const el = chatContainerRef.current;
    if (!el) return;
    setShowScrollBtn(
      el.scrollHeight - el.scrollTop - el.clientHeight > 120 &&
        messages.length > 5,
    );
  };

  /* Cleanup poll */
  useEffect(
    () => () => {
      if (pollRef.current) clearTimeout(pollRef.current);
    },
    [],
  );

  /* Fetch session stage */
  const fetchSessionStage = useCallback(async (sessionId) => {
    const session = await fetchWhatsappSessionDetailsAPI(sessionId);
    setCurrentStage(
      session?.current_stage ?? session?.currentStage ?? session?.stage ?? null,
    );
  }, []);

  /* Fetch history */
  const fetchHistory = useCallback(async (sessionId) => {
    return fetchPlaygroundHistoryAPI(sessionId);
  }, []);

  /* Load chat on assistant change */
  useEffect(() => {
    if (!selectedAssistant) {
      setMessages([]);
      setCurrentStage(null);
      return;
    }
    if (pollRef.current) {
      clearTimeout(pollRef.current);
      pollRef.current = null;
    }
    setWaitingReply(false);

    if (sandboxSessionId) {
      fetchHistory(sandboxSessionId).then((history) => {
        setMessages(history);
        lastBotCountRef.current = history.filter(
          (m) => m.role === "bot",
        ).length;
      });
      fetchSessionStage(sandboxSessionId);
    } else {
      setMessages([]);
      lastBotCountRef.current = 0;
      setCurrentStage(null);
    }
  }, [selectedAssistant, sandboxSessionId, fetchHistory, fetchSessionStage]);

  /* Polling */
  const pollForReply = useCallback(
    (sessionId) => {
      const poll = async () => {
        try {
          const history = await fetchHistory(sessionId);
          const botCount = history.filter((m) => m.role === "bot").length;
          if (botCount > lastBotCountRef.current) {
            lastBotCountRef.current = botCount;
            fetchSessionStage(sessionId);
            setMessages(
              history.map((hm) => ({
                ...hm,
                status: hm.role === "user" ? "sent" : undefined,
              })),
            );
            setWaitingReply(false);
          } else {
            pollRef.current = setTimeout(poll, POLL_INTERVAL);
          }
        } catch {
          pollRef.current = setTimeout(poll, POLL_INTERVAL);
        }
      };
      poll();
    },
    [fetchHistory, fetchSessionStage],
  );

  /* Send */
  const handleSend = async () => {
    const text = messageText.trim();
    if (
      (!text && attach.selectedFiles.length === 0) ||
      !assistantPhone ||
      !sandboxSessionId ||
      attach.uploading
    )
      return;

    const hasFiles = attach.selectedFiles.length > 0;
    if (hasFiles) attach.startUpload();

    const mediaType = attach.getMediaType();
    const { mediaBytes } = await attach.buildMediaPayload(
      hasFiles ? attach.setUploadProgress : undefined,
    );

    const optimisticMsg = {
      id: Date.now(),
      role: "user",
      message: text,
      media:
        attach.previewUrls.length > 0 ? [...attach.previewUrls] : undefined,
      created_at: new Date().toISOString(),
      status: "sending",
    };

    setMessages((prev) => [...prev, optimisticMsg]);
    setMessageText("");
    attach.clearFiles();
    setWaitingReply(true);
    if (pollRef.current) clearTimeout(pollRef.current);
    if (textareaRef.current) textareaRef.current.style.height = "40px";

    try {
      await dispatch(
        sendPlaygroundMessageAPI({
          from_number: assistantPhone,
          message: text,
          ...(mediaBytes.length > 0
            ? { media_bytes: mediaBytes, media_type: mediaType }
            : {}),
        }),
      );

      setMessages((prev) =>
        prev.map((m) =>
          m.id === optimisticMsg.id ? { ...m, status: "sent" } : m,
        ),
      );
      if (hasFiles) {
        attach.finishUpload();
        setTimeout(() => pollForReply(sandboxSessionId), 300);
      } else {
        pollForReply(sandboxSessionId);
      }
    } catch (err) {
      const errorText =
        err?.response?.data?.detail ||
        err?.response?.data?.message ||
        err?.message ||
        "Failed to send message";
      setMessages((prev) => [
        ...prev,
        {
          _id: Date.now() + 1,
          role: "bot",
          message: `Error: ${errorText}`,
          created_at: new Date().toISOString(),
        },
      ]);
      if (hasFiles) {
        attach.setUploadProgress(0);
        attach.startUpload && (() => {});
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = async () => {
    if (pollRef.current) clearTimeout(pollRef.current);
    if (!sandboxSessionId) return;
    setIsClearing(true);
    try {
      await dispatch(deleteWhatsappSessionHistoryAPI(sandboxSessionId));
      setMessages([]);
      setWaitingReply(false);
      lastBotCountRef.current = 0;
      fetchSessionStage(sandboxSessionId);
    } catch {
      /* ignore */
    } finally {
      setIsClearing(false);
    }
  };

  /* ── No assistant selected ── */
  if (!selectedAssistant) {
    const hasAssistants = assistants.length > 0;
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-center p-4 md:p-8 bg-background min-w-0">
        <div className="w-20 h-20 rounded-3xl flex items-center justify-center mb-5 bg-primary/10 border border-primary/30">
          <FlaskConical className="w-10 h-10 text-primary opacity-45" />
        </div>
        {hasAssistants ? (
          <>
            <h4 className="text-lg font-bold mb-2 text-foreground">
              Select an assistant
            </h4>
            <p className="text-sm max-w-xs text-muted-foreground">
              Pick a WhatsApp assistant from the left panel to start testing in
              the playground
            </p>
          </>
        ) : (
          <>
            <h4 className="text-lg font-bold mb-2 text-foreground">
              No assistants yet
            </h4>
            <p className="text-sm max-w-xs text-muted-foreground mb-4">
              Create a WhatsApp assistant first to start testing it in the playground
            </p>
            <Button asChild className="flex items-center gap-2">
              <Link to={routes.wk.whatsappAssistant.create}>
                <Plus className="h-4 w-4" />
                New Assistant
              </Link>
            </Button>
          </>
        )}
      </div>
    );
  }

  return (
    <FileAttachContext.Provider value={attach}>
      <div className="flex-1 flex flex-col overflow-hidden relative bg-background min-w-0">
        {/* Header */}
        <div className="px-3 md:px-5 py-3 border-b border-border flex items-center justify-between gap-2 flex-shrink-0 bg-card min-w-0">
          <div className="flex items-center gap-2 md:gap-3 min-w-0 flex-1">
            <div className="w-8 h-8 rounded-full flex items-center justify-center bg-primary/10 border border-primary/30 flex-shrink-0">
              <FlaskConical className="w-4 h-4 text-primary" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <p className="text-sm font-semibold text-foreground truncate max-w-[120px] md:max-w-none">
                  {selectedAssistant.name}
                </p>
                {currentStage && (
                  <StageBadge
                    stageName={currentStage}
                    stageList={stages ?? []}
                  />
                )}
              </div>
              {sandboxSessionId && (
                <p className="text-[11px] text-muted-foreground hidden sm:block">
                  Active sandbox session
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5 md:gap-2 flex-shrink-0">
            {assistants.length > 0 && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="h-8 px-2 md:px-3 rounded-lg flex items-center gap-1.5 md:gap-2 text-xs font-medium border border-border bg-muted text-muted-foreground hover:bg-accent transition-colors">
                    <Bot className="w-3.5 h-3.5 flex-shrink-0" />
                    <span className="max-w-[80px] md:max-w-[120px] truncate hidden sm:inline">
                      {selectedAssistant.name}
                    </span>
                    <ChevronDown className="w-3 h-3 flex-shrink-0" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-52">
                  {assistants.map((a) => (
                    <DropdownMenuItem
                      key={a._id}
                      onClick={() => onAssistantChange(a._id)}
                      className="flex items-center gap-2 text-xs cursor-pointer"
                    >
                      <Bot className="w-3.5 h-3.5 flex-shrink-0" />
                      <span className="truncate font-medium flex-1">
                        {a.name}
                      </span>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            )}

            {sandboxSessionId && (
              <RefreshButton
                onRefresh={async () => {
                  await fetchSessionStage(sandboxSessionId);
                  const history = await fetchHistory(sandboxSessionId);
                  setMessages(history);
                }}
              />
            )}
            <ChatHeaderMenu
              onClearChat={clearChat}
              isClearing={isClearing}
              disabled={messages.length === 0}
            />
          </div>
        </div>

        {/* Messages */}
        <div
          ref={chatContainerRef}
          className="flex-1 overflow-y-auto relative"
          onScroll={handleScroll}
        >
          {messages.length > 0 ? (
            <ChatMessageList messages={messages} waitingReply={waitingReply} />
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center px-4">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 bg-primary/10 border border-primary/30">
                <FlaskConical className="w-8 h-8 text-primary opacity-40" />
              </div>
              <p className="text-base font-semibold text-foreground">
                No messages yet
              </p>
              <p className="text-sm mt-1 text-muted-foreground">
                {!sandboxSessionId
                  ? "Send a message to start a sandbox session"
                  : "Send a message to test your agent"}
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
        <div className="border-t border-border px-3 py-3 bg-card flex-shrink-0">
          <UploadProgressBar />
          <SizeErrorBanner />
          <FilePreviewStrip />

          {/* Compose row */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <AttachPopup disabled={!sandboxSessionId} />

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
                disabled={attach.uploading || !sandboxSessionId}
                placeholder={
                  !sandboxSessionId
                    ? "No sandbox session available..."
                    : "Type a message to test your agent..."
                }
                className="w-full bg-transparent border-none outline-none resize-none pl-4 pr-12 py-2.5 text-sm text-foreground placeholder:text-muted-foreground disabled:opacity-50"
                style={{ maxHeight: "120px", minHeight: "40px" }}
              />
              <button
                type="submit"
                disabled={
                  (!messageText.trim() && attach.selectedFiles.length === 0) ||
                  attach.uploading ||
                  !sandboxSessionId
                }
                className="absolute right-1.5 bottom-1.5 h-8 w-8 rounded-full flex items-center justify-center bg-primary text-primary-foreground transition-all disabled:opacity-30"
              >
                {attach.uploading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </button>
            </div>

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
      </div>
    </FileAttachContext.Provider>
  );
};

export default PlaygroundChatPanel;
