import JsonTextareaField from "@/features/voiceAssistant/components/JsonTextareaField";
import SandboxWebInterface from "@/features/voiceAssistant/components/SandboxWebInterface";
import SystemGeneratedVariablesModal from "@/features/voiceAssistant/components/SystemGeneratedVariablesModal";
import SystemPrompt from "@/features/voiceAssistant/components/SystemPrompt";
import ValidateUserModal from "@/features/voiceAssistant/components/ValidateUserModal";
import WaveformVisualizer from "@/features/voiceAssistant/components/WaveformVisualizer";
import VoiceAssistantFilter from "@/shared/components/filters/VoiceAssistantFilter";
import { Button } from "@/shared/ui/button";
import { safeParse } from "@/shared/utils/common";
import toast from "@/shared/utils/toast";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";

const parseJson = (val, returnBool = false) => {
  try {
    const cleaned = val
      .trim()
      .replace(/,\s*$/g, "")
      .replace(/,\s*([}\]])/g, "$1");
    const parsed = JSON.parse(cleaned);
    return returnBool ? true : parsed;
  } catch {
    return returnBool ? false : {};
  }
};
const isValidJson = (val) => parseJson(val, true);

const VoiceAssistantSandboxPage = () => {
  const { voiceAssistantList } = useSelector((state) => state.voiceAssistant);

  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [filters, setFilters] = useState({});
  const [selectedAssistantId, setSelectedAssistantId] = useState(null);
  const [selectedAssistantData, setSelectedAssistantData] = useState(null);
  const [payloadJson, setPayloadJson] = useState("");
  const [metadataJson, setMetadataJson] = useState("");
  const [systemPrompt, setSytemPrompt] = useState(null);

  // For WebInterface
  const [isCallActive, setIsCallActive] = useState(false);

  useEffect(() => {
    checkAuth();
  }, []);

  useEffect(() => {
    if (selectedAssistantId && voiceAssistantList?.data) {
      const assistant = voiceAssistantList.data.find(
        (a) => a._id === selectedAssistantId,
      );

      if (assistant) {
        setSytemPrompt(assistant?.agent?.systemPrompt);
        setSelectedAssistantData(assistant);
      }
    }
  }, [selectedAssistantId, voiceAssistantList]);

  const checkAuth = () => {
    const sk = window.sessionStorage.getItem("privatekey");
    const pk = window.sessionStorage.getItem("publicKey");
    const ws = window.localStorage.getItem("workspace");

    if (sk && pk && ws) {
      setIsAuthenticated(true);
      setIsAuthModalOpen(false);
    } else {
      setIsAuthenticated(false);
      setIsAuthModalOpen(true);
    }
  };

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
    setIsAuthModalOpen(false);
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    if (key === "assistant") {
      setSelectedAssistantId(value);
    }
  };

  const handleClearAssistant = () => {
    setSelectedAssistantId(null);
    setSelectedAssistantData(null);
    setPayloadJson("");
    setMetadataJson("");
    setFilters({});
    setIsCallActive(false);
  };

  if (!isAuthenticated) {
    return (
      <ValidateUserModal
        isOpen={isAuthModalOpen}
        onClose={() => {}}
        onSuccess={handleAuthSuccess}
      />
    );
  }

  const assistantPayload = {
    assistant: selectedAssistantId,
    systemPrompt,
    payload: safeParse(payloadJson),
    metadata: safeParse(metadataJson),
  };

  const validateCall = () => {
    if (!selectedAssistantId)
      return toast.error("Please select an assistant"), false;
    if (!systemPrompt?.trim())
      return toast.error("System prompt cannot be empty"), false;
    if (!payloadJson?.trim())
      return toast.error("Payload cannot be empty"), false;
    if (!isValidJson(payloadJson))
      return toast.error("Payload must be valid JSON"), false;
    if (metadataJson?.trim() && !isValidJson(metadataJson))
      return toast.error("Metadata must be valid JSON"), false;
    return true;
  };

  return (
    <>
      <div className="h-screen flex flex-col bg-background p-4 overflow-hidden">
        <div className="mb-5 flex justify-center items-center gap-2 px-4 py-2">
          <h1 className="text-5xl font-bold text-foreground text-center">
            Voice <span className="highlights">Agents</span>
          </h1>
        </div>

        <div className="flex-1 min-h-0 flex gap-6 mx-auto w-full">
          <div className="w-full flex flex-col items-center h-full">
            {!selectedAssistantId ? (
              <div className="w-full max-w-md space-y-4">
                <VoiceAssistantFilter
                  filters={filters}
                  onFilterChange={handleFilterChange}
                />
              </div>
            ) : (
              <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-6 h-full min-h-0">
                {/* Left Column: System Prompt */}
                <div className="border rounded-xl p-4 bg-card/5 backdrop-blur-sm overflow-y-auto h-full">
                  <div className="flex justify-between">
                    <h2 className="text-xl font-semibold mb-4">
                      System Prompt
                    </h2>
                    <SystemGeneratedVariablesModal />
                  </div>
                  <SystemPrompt
                    formData={{
                      system_prompt: systemPrompt || "",
                    }}
                    onChange={(val) => setSytemPrompt(val)}
                  />
                </div>

                {/* Right Column: Configuration & WebInterface */}
                <div className="border rounded-xl p-4 bg-card/5 backdrop-blur-sm flex flex-col h-full overflow-hidden">
                  <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Configuration</h2>
                    {!isCallActive && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={handleClearAssistant}
                      >
                        Change Assistant
                      </Button>
                    )}
                  </div>

                  <div className="flex-1 overflow-y-auto pr-2 min-h-0 relative">
                    {isCallActive ? (
                      <div className="flex items-center justify-center h-full">
                        <WaveformVisualizer isActive={isCallActive} />
                      </div>
                    ) : (
                      <div className="flex flex-col h-full gap-4">
                        <JsonTextareaField
                          label="Payload"
                          value={payloadJson}
                          onChange={setPayloadJson}
                          placeholder='{"user":{"name":"John"}}'
                          minHeight="flex-1"
                        />

                        <JsonTextareaField
                          label="Metadata"
                          value={metadataJson}
                          onChange={setMetadataJson}
                          placeholder='{"language":"en","source":"web"}'
                          minHeight="flex-1"
                        />
                      </div>
                    )}
                  </div>
                  {/* WebInterface integrated UNDER inputs */}
                  <div className="mt-4 pt-4">
                    <SandboxWebInterface
                      data={selectedAssistantData}
                      onCallStateChange={setIsCallActive}
                      assistantPayload={assistantPayload}
                      validateCall={validateCall}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default VoiceAssistantSandboxPage;
