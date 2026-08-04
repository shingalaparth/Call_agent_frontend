import SystemPrompt from "@/features/voiceAssistant/components/SystemPrompt";
import ToolsOptions from "@/features/voiceAssistant/components/shared/ToolsOptions";
import { useWhatsAppAssistantForm } from "@/features/whatsappAssistant/hooks/useWhatsAppAssistantForm";
import { fetchWhatsappAssistantDetailsAPI } from "@/features/whatsappAssistant/store/whatsappAssistantSlice";
import { Button } from "@/shared/ui/button";
import {
  Check,
  ChevronDown,
  FileText,
  GitBranch,
  Info,
  Loader2,
  Plus,
  Save,
  Settings,
  Trash2,
  Wrench,
} from "lucide-react";
import UnsavedChangesModal from "@/shared/components/UnsavedChangesModal";
import { useUnsavedChanges } from "@/shared/hooks/useUnsavedChanges";
import { useEffect, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";

// ---------------------------------------------------------------------------
// Collapsible Section
// ---------------------------------------------------------------------------
const CollapsibleSection = ({
  title,
  description,
  icon: Icon,
  isOpen,
  onToggle,
  stepIndex,
  totalSteps,
  isCompleted,
  children,
}) => (
  <div
    className={`rounded-2xl overflow-hidden transition-all border ${
      isOpen ? "border-primary/40 shadow-md" : "border-border shadow-sm"
    } bg-card`}
  >
    <button
      type="button"
      onClick={onToggle}
      className={`w-full px-4 sm:px-6 py-4 flex items-center gap-3 sm:gap-4 text-left transition-colors ${
        isOpen ? "bg-primary/5" : "bg-muted/30"
      }`}
    >
      <div
        className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold ${
          isCompleted
            ? "bg-green-500 text-white"
            : isOpen
            ? "bg-primary text-primary-foreground"
            : "bg-muted text-muted-foreground"
        }`}
      >
        {isCompleted ? <Check className="w-3.5 h-3.5" /> : stepIndex + 1}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <Icon
            className={`w-4 h-4 flex-shrink-0 ${
              isOpen ? "text-primary" : "text-muted-foreground"
            }`}
          />
          <h3 className="text-sm font-semibold text-foreground">{title}</h3>
          <span className="text-[10px] font-medium px-1.5 py-0.5 rounded bg-muted text-muted-foreground">
            {stepIndex + 1}/{totalSteps}
          </span>
        </div>
        {description && (
          <p className="text-xs mt-0.5 truncate text-muted-foreground">
            {description}
          </p>
        )}
      </div>

      <ChevronDown
        className={`w-4 h-4 flex-shrink-0 text-muted-foreground transition-transform duration-200 ${
          isOpen ? "rotate-180" : "rotate-0"
        }`}
      />
    </button>

    {isOpen && (
      <div className="px-4 sm:px-6 py-5 border-t border-border">{children}</div>
    )}
  </div>
);

// ---------------------------------------------------------------------------
// Field Label
// ---------------------------------------------------------------------------
const FieldLabel = ({ children, required }) => (
  <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5 text-muted-foreground">
    {children}
    {required && <span className="text-destructive ml-0.5">*</span>}
  </label>
);

// ---------------------------------------------------------------------------
// Input class
// ---------------------------------------------------------------------------
const inputCls =
  "w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition disabled:opacity-50 disabled:cursor-not-allowed";

const disabledStyle = { opacity: 0.5, pointerEvents: "none" };

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------
const WhatsAppAssistantCreatePage = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const { whatsappAssistantDetails } = useSelector(
    (state) => state.whatsappAssistant,
  );

  // Page owns the fetch — hook just receives the data
  useEffect(() => {
    if (!isEditMode || !id) return;
    dispatch(fetchWhatsappAssistantDetailsAPI(id));
  }, [id, isEditMode, dispatch]);

  const allowNavigationRef = useRef(null);

  const {
    loading,
    isDirty,
    formData,
    openSections,
    toggleSection,
    isBasicComplete,
    isConfigComplete,
    isPromptComplete,
    isStagesComplete,
    handleFormChange,
    handleSubmit,
    addStage,
    insertStageAfter,
    removeStage,
    updateStage,
    connectedNumbers,
    numbersLoading,
  } = useWhatsAppAssistantForm(
    isEditMode ? whatsappAssistantDetails?.data : null,
    allowNavigationRef,
  );

  const { blocker, allowNavigation } = useUnsavedChanges(isDirty);
  allowNavigationRef.current = allowNavigation;

  const fetching = isEditMode && whatsappAssistantDetails?.loading;

  if (fetching) {
    return (
      <div className="flex flex-col items-center justify-center h-full gap-3">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
        <span className="text-sm text-muted-foreground">
          Loading assistant details...
        </span>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col overflow-hidden">
      <div className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto space-y-3 sm:space-y-4 p-4 sm:p-6 pb-10">
            {/* ── Basic Info ── */}
            <CollapsibleSection
              title="Basic Information"
              description="Name your WhatsApp assistant"
              icon={Info}
              isOpen={openSections.basic}
              onToggle={() => toggleSection("basic")}
              stepIndex={0}
              totalSteps={5}
              isCompleted={isBasicComplete && !openSections.basic}
            >
              <div>
                <FieldLabel required={!isEditMode}>Account name</FieldLabel>
                <input
                  type="text"
                  disabled={isEditMode}
                  placeholder="e.g. Sales Support"
                  className={inputCls}
                  style={isEditMode ? disabledStyle : undefined}
                  value={formData.name}
                  onChange={(e) => handleFormChange("name", e.target.value)}
                />
              </div>
            </CollapsibleSection>

            {/* ── WhatsApp Config ── */}
            <CollapsibleSection
              title="WhatsApp Configuration"
              description="Select a connected WhatsApp number"
              icon={Settings}
              isOpen={openSections.config}
              onToggle={() => toggleSection("config")}
              stepIndex={1}
              totalSteps={5}
              isCompleted={isConfigComplete && !openSections.config}
            >
              <div>
                <FieldLabel required={!isEditMode}>WhatsApp number</FieldLabel>
                {isEditMode ? (
                  <input
                    type="text"
                    disabled
                    className={inputCls}
                    style={disabledStyle}
                    value={
                      connectedNumbers.find(
                        (n) => n._id === formData.phoneNumber,
                      )?.phoneNumber ||
                      formData.phoneNumber ||
                      ""
                    }
                  />
                ) : (
                  <select
                    className={inputCls}
                    value={formData.phoneNumber}
                    disabled={numbersLoading}
                    onChange={(e) =>
                      handleFormChange("phoneNumber", e.target.value)
                    }
                  >
                    <option value="">
                      {numbersLoading
                        ? "Loading numbers..."
                        : "Select a number"}
                    </option>
                    {connectedNumbers.map((n) => (
                      <option key={n._id} value={n._id}>
                        {n.phoneNumber}
                        {n.displayName ? ` — ${n.displayName}` : ""}
                      </option>
                    ))}
                  </select>
                )}
                {!isEditMode &&
                  !numbersLoading &&
                  connectedNumbers.length === 0 && (
                    <p className="text-xs mt-1.5 text-destructive">
                      No connected numbers found. Please add and connect a
                      WhatsApp number first.
                    </p>
                  )}
              </div>
            </CollapsibleSection>

            {/* ── System Prompt ── */}
            <CollapsibleSection
              title="System Prompt"
              description="Define how your AI agent should behave and respond"
              icon={FileText}
              isOpen={openSections.prompt}
              onToggle={() => toggleSection("prompt")}
              stepIndex={2}
              totalSteps={5}
              isCompleted={isPromptComplete && !openSections.prompt}
            >
              <SystemPrompt
                formData={{ system_prompt: formData.prompt }}
                onChange={(value) => handleFormChange("prompt", value)}
              />
              {formData.prompt && (
                <p className="text-[11px] mt-3 text-right text-muted-foreground">
                  {formData.prompt.length} characters
                </p>
              )}
            </CollapsibleSection>

            {/* ── Stage Flow ── */}
            <CollapsibleSection
              title="Stage Flow"
              description="Define conversation stages and their goals"
              icon={GitBranch}
              isOpen={openSections.stages}
              onToggle={() => toggleSection("stages")}
              stepIndex={3}
              totalSteps={5}
              isCompleted={isStagesComplete && !openSections.stages}
            >
              {(formData.stage_flow?.length ?? 0) === 0 ? (
                <div className="flex flex-col gap-3 items-center justify-center text-center py-8 sm:py-10 rounded-xl border-2 border-dashed border-border">
                  <p className="text-sm text-muted-foreground">
                    No stages defined yet.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={addStage}
                    className="flex items-center gap-1.5"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add First Stage
                  </Button>
                </div>
              ) : (
                <div className="space-y-0">
                  {formData.stage_flow.map((flow, index) => (
                    <div key={index}>
                      <div className="p-3 sm:p-4 rounded-xl border border-border bg-muted/30">
                        <div className="flex items-center justify-between mb-3">
                          <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
                            Stage {index + 1}
                          </span>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => removeStage(index)}
                            className="h-7 w-7 text-destructive hover:text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </Button>
                        </div>
                        <div className="space-y-3">
                          <div>
                            <FieldLabel>Stage name</FieldLabel>
                            <input
                              type="text"
                              placeholder="e.g. greeting, qualification"
                              className={inputCls}
                              value={flow.stage}
                              onChange={(e) =>
                                updateStage(index, "stage", e.target.value)
                              }
                            />
                          </div>
                          <div>
                            <FieldLabel>Goal</FieldLabel>
                            <textarea
                              placeholder="What should the agent achieve in this stage?"
                              rows={2}
                              className={inputCls}
                              style={{ resize: "none" }}
                              value={flow.goal}
                              onChange={(e) =>
                                updateStage(index, "goal", e.target.value)
                              }
                            />
                          </div>
                        </div>
                      </div>

                      {/* Insert between stages */}
                      <div className="py-2">
                        <div className="relative flex items-center justify-center h-px">
                          <div className="absolute inset-x-0 top-1/2 h-px bg-border" />
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => insertStageAfter(index)}
                            className="relative z-10 rounded-full text-xs h-7 px-3 gap-1 bg-card"
                          >
                            <Plus className="w-3 h-3" />
                            Add Stage
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CollapsibleSection>

            {/* ── Tools ── */}
            <CollapsibleSection
              title="Tools"
              description="Connect integrations and tools for this assistant"
              icon={Wrench}
              isOpen={openSections.tools}
              onToggle={() => toggleSection("tools")}
              stepIndex={4}
              totalSteps={5}
              isCompleted={false}
            >
              <ToolsOptions
                selectedTools={formData.tools}
                onToolsChange={(val) => handleFormChange("tools", val)}
                toolPayload={formData.toolPayload}
                onToolPayloadChange={(val) =>
                  handleFormChange("toolPayload", val)
                }
              />
            </CollapsibleSection>

            {/* Bottom actions */}
            <div className="flex items-center justify-end pt-2">
              <Button
                type="button"
                onClick={handleSubmit}
                disabled={loading}
                className="flex items-center gap-2"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    {isEditMode ? "Saving..." : "Creating..."}
                  </>
                ) : isEditMode ? (
                  <>
                    <Save className="w-4 h-4" />
                    Save Changes
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" />
                    Create Assistant
                  </>
                )}
              </Button>
            </div>
          </div>
      </div>

      <UnsavedChangesModal
        open={blocker.state === "blocked"}
        onLeave={blocker.proceed}
        onStay={blocker.reset}
      />
    </div>
  );
};

export default WhatsAppAssistantCreatePage;
