import { getFilesApi } from "@/features/knowledgeBase/store/knowledgeBaseSlice";
import { fetchTools } from "@/features/users/store/userSlice";
import AvailabilityCheckModal from "@/features/voiceAssistant/components/AvailabilityCheckModal";
import KnowledgeBaseModal from "@/features/voiceAssistant/components/KnowledgeBaseModal";
import { TOOLS_SLUG } from "@/features/voiceAssistant/utils/constants";
import { Button } from "@/shared/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/ui/card";
import { Checkbox } from "@/shared/ui/checkbox";
import { Label } from "@/shared/ui/label";
import { Separator } from "@/shared/ui/separator";
import { Wrench } from "lucide-react";
import { useEffect, useState } from "react";
import { FiLoader } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";

const ToolsOptions = ({ selectedTools, onToolsChange, toolPayload, onToolPayloadChange }) => {
  const dispatch = useDispatch();
  const toolsData = useSelector((state) => state.user.tools);
  const [isAvailabilityModalOpen, setIsAvailabilityModalOpen] = useState(false);
  const [isKnowledgeBaseModalOpen, setIsKnowledgeBaseModalOpen] = useState(false);
  const [currentTool, setCurrentTool] = useState(null);

  useEffect(() => {
    dispatch(fetchTools());
    dispatch(getFilesApi());
  }, [dispatch]);

  const getIntegrationEntry = (integrationId) =>
    selectedTools?.find((t) => (t.integration_id?._id || t.integration_id) === integrationId);

  const isIntegrationSelected = (integrationId) => !!getIntegrationEntry(integrationId);

  const isToolSelected = (integrationId, toolId) =>
    getIntegrationEntry(integrationId)?.tools?.includes(toolId) || false;

  const handleIntegrationToggle = (integration) => {
    const integrationId = integration.integration_id?._id;
    const entry = getIntegrationEntry(integrationId);

    if (entry) {
      onToolsChange(
        selectedTools.filter((t) => (t.integration_id?._id || t.integration_id) !== integrationId),
      );
      if (entry.tools?.length && onToolPayloadChange) {
        const newPayload = { ...toolPayload };
        entry.tools.forEach((id) => delete newPayload[id]);
        onToolPayloadChange(newPayload);
      }
    } else {
      onToolsChange([
        ...selectedTools,
        {
          integration_id: integrationId,
          tools: integration.tools.map((t) => t._id),
        },
      ]);
    }
  };

  const handleToolToggle = (integrationId, tool) => {
    const toolId = tool._id;
    const isSelected = isToolSelected(integrationId, toolId);

    if (!isSelected && tool.slug === TOOLS_SLUG.checkMeetingAvailability) {
      setCurrentTool(tool);
      setIsAvailabilityModalOpen(true);
    }

    if (!isSelected && tool.slug === TOOLS_SLUG.ragQuerySearchTool) {
      setCurrentTool(tool);
      setIsKnowledgeBaseModalOpen(true);
    }

    const existingIdx = selectedTools?.findIndex(
      (t) => (t.integration_id?._id || t.integration_id) === integrationId,
    );

    let newTools;
    if (existingIdx === -1) {
      newTools = [...selectedTools, { integration_id: integrationId, tools: [toolId] }];
    } else {
      newTools = selectedTools
        .map((t, i) => {
          if (i !== existingIdx) return t;
          const tools = isSelected
            ? t.tools.filter((id) => id !== toolId)
            : [...(t.tools || []), toolId];
          return { ...t, tools };
        })
        .filter((t) => t.tools.length > 0);
    }

    onToolsChange(newTools);

    if (isSelected && toolPayload[toolId] && onToolPayloadChange) {
      const newPayload = { ...toolPayload };
      delete newPayload[toolId];
      onToolPayloadChange(newPayload);
    }
  };

  const handleModalSave = (payload) => {
    if (currentTool && onToolPayloadChange) {
      onToolPayloadChange({ ...toolPayload, [currentTool._id]: payload });
    }
  };

  return (
    <Card className="overflow-hidden rounded-lg py-0 gap-0">
      <CardHeader className="flex flex-row items-center bg-muted/50 px-3.5 py-2 space-y-0">
        <Wrench className="h-3.5 w-3.5 text-muted-foreground mr-2" />
        <CardTitle className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Tools & Integrations
        </CardTitle>
      </CardHeader>

      <CardContent className="p-0">
        {toolsData.loading ? (
          <div className="flex items-center gap-2 px-3.5 py-3 text-sm text-muted-foreground">
            <FiLoader className="animate-spin" size={14} />
            Loading tools...
          </div>
        ) : toolsData.data?.length === 0 ? (
          <p className="text-sm text-muted-foreground px-3.5 py-3">No tools available.</p>
        ) : (
          toolsData.data?.map((integration, idx) => {
            const integrationId = integration.integration_id?._id;
            const selected = isIntegrationSelected(integrationId);
            return (
              <div key={integrationId}>
                <div className="flex items-center gap-3 px-3.5 py-1.5 transition-colors hover:bg-muted/50">
                  <Checkbox
                    id={`integration-${integrationId}`}
                    checked={selected}
                    onCheckedChange={() => handleIntegrationToggle(integration)}
                  />
                  <Label
                    htmlFor={`integration-${integrationId}`}
                    className="flex-1 text-sm font-medium capitalize cursor-pointer"
                  >
                    {integration.integration_id.name}
                  </Label>
                  <span className="text-xs text-muted-foreground">
                    {integration.tools?.length} tools
                  </span>
                </div>

                {selected &&
                  integration.tools?.length > 0 &&
                  integration.tools.map((tool, tIdx) => (
                    <div key={tool?._id}>
                      <div className="flex items-center gap-3 pl-9 pr-3.5 py-1.5 transition-colors hover:bg-muted/30">
                        <Checkbox
                          id={`tool-${tool._id}`}
                          checked={isToolSelected(integrationId, tool._id)}
                          onCheckedChange={() => handleToolToggle(integrationId, tool)}
                        />
                        <Label
                          htmlFor={`tool-${tool._id}`}
                          className="flex-1 min-w-0 truncate text-sm text-muted-foreground cursor-pointer"
                        >
                          {tool.name}
                        </Label>
                        {tool.slug === TOOLS_SLUG.checkMeetingAvailability &&
                          isToolSelected(integrationId, tool._id) && (
                            <Button
                              variant="ghost"
                              size="sm"
                              type="button"
                              className="h-5 shrink-0 px-2 text-xs hover:bg-transparent!"
                              onClick={() => {
                                setCurrentTool(tool);
                                setIsAvailabilityModalOpen(true);
                              }}
                            >
                              Configure
                            </Button>
                          )}
                        {tool.slug === TOOLS_SLUG.ragQuerySearchTool &&
                          isToolSelected(integrationId, tool._id) && (
                            <Button
                              variant="ghost"
                              size="sm"
                              type="button"
                              className="h-5 shrink-0 px-2 text-xs hover:bg-transparent!"
                              onClick={() => {
                                setCurrentTool(tool);
                                setIsKnowledgeBaseModalOpen(true);
                              }}
                            >
                              Configure
                            </Button>
                          )}
                      </div>
                      {tIdx < integration.tools.length - 1 && <Separator />}
                    </div>
                  ))}

                {idx < toolsData.data.length - 1 && <Separator />}
              </div>
            );
          })
        )}
      </CardContent>

      {currentTool && (
        <AvailabilityCheckModal
          isOpen={isAvailabilityModalOpen}
          onClose={() => setIsAvailabilityModalOpen(false)}
          onSave={handleModalSave}
          initialData={toolPayload[currentTool._id] || {}}
          toolName={currentTool.name}
        />
      )}

      {currentTool && (
        <KnowledgeBaseModal
          isOpen={isKnowledgeBaseModalOpen}
          onClose={() => setIsKnowledgeBaseModalOpen(false)}
          onSave={handleModalSave}
          initialData={toolPayload[currentTool._id] || []}
        />
      )}
    </Card>
  );
};

export default ToolsOptions;
