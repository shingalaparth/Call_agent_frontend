import {
  fetchWhatsappAssistantListAPI,
  fetchWhatsappStageListAPI,
} from "@/features/whatsappAssistant/store/whatsappAssistantSlice";
import PlaygroundChatPanel from "@/features/whatsappPlayground/components/PlaygroundChatPanel";
import { useEffect, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const WhatsAppPlaygroundPage = () => {
  const dispatch = useDispatch();
  const { whatsappAssistantList, whatsappStageList } = useSelector(
    (state) => state.whatsappAssistant,
  );

  const allAssistants = useMemo(
    () => whatsappAssistantList?.data ?? [],
    [whatsappAssistantList?.data],
  );
  const activeAssistants = useMemo(
    () => allAssistants.filter((a) => a.isActive),
    [allAssistants],
  );
  const stages = useMemo(
    () => whatsappStageList?.data ?? [],
    [whatsappStageList?.data],
  );

  const [selectedAssistantId, setSelectedAssistantId] = useState(null);

  useEffect(() => {
    dispatch(
      fetchWhatsappAssistantListAPI({
        select: { defaultSession: 1, phoneNumber: 1 },
      }),
    );
  }, [dispatch]);

  // Auto-select first active assistant
  useEffect(() => {
    if (!activeAssistants.length) return;
    const exists = activeAssistants.some((a) => a._id === selectedAssistantId);
    if (!selectedAssistantId || !exists) {
      setSelectedAssistantId(activeAssistants[0]._id);
    }
  }, [activeAssistants, selectedAssistantId]);

  // Fetch stage list when assistant changes
  useEffect(() => {
    if (selectedAssistantId)
      dispatch(fetchWhatsappStageListAPI(selectedAssistantId));
  }, [dispatch, selectedAssistantId]);

  const selectedAssistant =
    activeAssistants.find((a) => a._id === selectedAssistantId) ?? null;

  const handleAssistantChange = (id) => setSelectedAssistantId(id);

  return (
    <div className="h-full overflow-hidden">
      <div className="h-full flex overflow-hidden rounded-xl border border-border">
        <PlaygroundChatPanel
          assistants={activeAssistants}
          assistantsLoading={whatsappAssistantList?.loading}
          selectedAssistant={selectedAssistant}
          stages={stages}
          onAssistantChange={handleAssistantChange}
        />
      </div>
    </div>
  );
};

export default WhatsAppPlaygroundPage;
