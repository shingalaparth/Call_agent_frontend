import { DEFAULT_PAGE_SIZE } from "@/constants/pagination";
import ChatPanel from "@/features/whatsappAssistant/components/ChatPanel";
import SendTemplateModal from "@/features/whatsappAssistant/components/SendTemplateModal";
import SessionListPanel from "@/features/whatsappAssistant/components/SessionListPanel";
import {
  deleteWhatsappSessionHistoryAPI,
  fetchWhatsappAssistantDetailsAPI,
  fetchWhatsappChatHistoryAPI,
  fetchWhatsappSessionDetailsAPI,
  fetchWhatsappSessionsAPI,
  fetchWhatsappStageListAPI,
  sendWhatsappMessageAPI,
} from "@/features/whatsappAssistant/store/whatsappAssistantSlice";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";

const WhatsAppAssistantViewPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const {
    whatsappAssistantDetails,
    whatsappStageList,
    whatsappSessions,
    whatsappChatHistory,
    sendWhatsappMessage,
  } = useSelector((state) => state.whatsappAssistant);

  const assistant = whatsappAssistantDetails?.data ?? null;

  const sessions = useMemo(
    () => whatsappSessions?.data ?? [],
    [whatsappSessions?.data],
  );
  const chatHistory = useMemo(
    () => whatsappChatHistory?.data ?? [],
    [whatsappChatHistory?.data],
  );
  const stageList = useMemo(
    () => whatsappStageList?.data ?? [],
    [whatsappStageList?.data],
  );

  const [selectedSession, setSelectedSession] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(DEFAULT_PAGE_SIZE);
  const [activeStage, setActiveStage] = useState(null);
  const [showChat, setShowChat] = useState(false);
  const [showSendTemplate, setShowSendTemplate] = useState(false);

  // Debounce search
  useEffect(() => {
    const t = setTimeout(() => setDebouncedSearch(searchQuery), 400);
    return () => clearTimeout(t);
  }, [searchQuery]);

  // Fetch stage list for this assistant
  useEffect(() => {
    if (id) dispatch(fetchWhatsappStageListAPI(id));
  }, [dispatch, id]);

  // Fetch assistant details so we can guard template dispatch
  useEffect(() => {
    if (id) dispatch(fetchWhatsappAssistantDetailsAPI(id));
  }, [dispatch, id]);

  // Reset to page 1 on filter/search change
  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearch, activeStage, itemsPerPage]);

  // Fetch sessions
  useEffect(() => {
    if (!id) return;
    dispatch(
      fetchWhatsappSessionsAPI(id, {
        page: currentPage,
        search: debouncedSearch,
        stageFilter: activeStage,
        limit: itemsPerPage,
      }),
    );
  }, [dispatch, id, currentPage, debouncedSearch, activeStage, itemsPerPage]);

  // Fetch chat history when selected session changes
  useEffect(() => {
    if (selectedSession?._id)
      dispatch(fetchWhatsappChatHistoryAPI(selectedSession._id));
  }, [dispatch, selectedSession?._id]);

  const handleSessionClick = (session) => {
    setSelectedSession(session);
    setShowChat(true);
  };

  const handleSend = (text, mediaBytes = [], mediaNames = []) =>
    dispatch(
      sendWhatsappMessageAPI(
        id,
        selectedSession.to_number,
        text,
        mediaBytes,
        mediaNames,
        null,
        selectedSession._id,
      ),
    );

  const handleClearChat = () => {
    if (selectedSession?._id)
      dispatch(deleteWhatsappSessionHistoryAPI(selectedSession._id));
  };

  const handleRefreshSession = async () => {
    if (!selectedSession?._id) return;
    const updated = await fetchWhatsappSessionDetailsAPI(selectedSession._id);
    if (updated) setSelectedSession((prev) => ({ ...prev, ...updated }));
    dispatch(fetchWhatsappChatHistoryAPI(selectedSession._id));
  };

  return (
    <>
      <div className="h-full overflow-hidden">
        <div className="h-full flex overflow-hidden rounded-xl border border-border">
          <SessionListPanel
            sessions={sessions}
            sessionsLoading={whatsappSessions?.loading}
            totalPages={whatsappSessions?.totalPages ?? 0}
            currentPage={currentPage}
            searchQuery={searchQuery}
            stageList={stageList}
            activeStage={activeStage}
            selectedSession={selectedSession}
            onSessionClick={handleSessionClick}
            onPageChange={setCurrentPage}
            onSearchChange={setSearchQuery}
            onStageChange={setActiveStage}
            onOpenTemplate={() => setShowSendTemplate(true)}
            mobileVisible={!showChat}
          />
          <ChatPanel
            assistant={assistant}
            selectedSession={selectedSession}
            chatHistory={chatHistory}
            loadingHistory={whatsappChatHistory?.loading}
            sending={sendWhatsappMessage?.loading}
            onSend={handleSend}
            onClearChat={handleClearChat}
            onRefreshSession={handleRefreshSession}
            onBack={() => setShowChat(false)}
            mobileVisible={showChat}
          />
        </div>
      </div>

      <SendTemplateModal
        assistant={assistant}
        open={showSendTemplate}
        onClose={() => setShowSendTemplate(false)}
        onSent={() => dispatch(fetchWhatsappSessionsAPI(id))}
      />
    </>
  );
};

export default WhatsAppAssistantViewPage;
