import CallInsightPlan from "@/features/voiceAssistant/components/shared/CallInsightPlan";
import EmailIntegrationSection from "@/features/voiceAssistant/components/shared/EmailIntegrationSection";
import PromptToggleSection from "@/features/voiceAssistant/components/shared/PromptToggleSection";

const AnalysisPlan = ({ formData, handleFormChange }) => {
  return (
    <div className="space-y-4">
      {/* Call Insight Plan (structured data extracted from calls) */}
      <CallInsightPlan
        callInsightPlan={formData.analysisPlan?.callInsightPlan || []}
        onChange={(val) =>
          handleFormChange("analysisPlan.callInsightPlan", val)
        }
      />
      {/* Success Criteria Plan */}
      <PromptToggleSection
        title="Success Criteria Plan"
        description="Define the criteria to determine if a call was successful."
        enabled={formData.analysisPlan?.successCriteriaPlanEnabled || false}
        onEnabledChange={(val) =>
          handleFormChange("analysisPlan.successCriteriaPlanEnabled", val)
        }
        value={formData.analysisPlan?.successCriteriaPlan || ""}
        onChange={(val) =>
          handleFormChange("analysisPlan.successCriteriaPlan", val)
        }
        placeholder="e.g. Call is successful if the user agrees to a follow-up."
        label="Success Criteria"
      />
      {/* Summary Plan */}{" "}
      <PromptToggleSection
        title="Summary Plan"
        description="Instructions for how the call summary should be generated."
        enabled={formData.analysisPlan?.summaryPlanEnabled || false}
        onEnabledChange={(val) =>
          handleFormChange("analysisPlan.summaryPlanEnabled", val)
        }
        value={formData.analysisPlan?.summaryPlan || ""}
        onChange={(val) => handleFormChange("analysisPlan.summaryPlan", val)}
        placeholder="e.g. Summarize the main objections and the final outcome."
        label="Summary Instructions"
      />
      <EmailIntegrationSection
        enabled={formData.variant?.config?.email?.enable || false}
        onEnabledChange={(val) =>
          handleFormChange("variant.config.email.enable", val)
        }
        prompt={formData.variant?.config?.email?.prompt || ""}
        onPromptChange={(val) =>
          handleFormChange("variant.config.email.prompt", val)
        }
        htmlTemplate={formData.variant?.config?.email?.htmlTemplate || ""}
        onHtmlTemplateChange={(val) =>
          handleFormChange("variant.config.email.htmlTemplate", val)
        }
        to={formData.variant?.config?.email?.to || []}
        onToChange={(val) => handleFormChange("variant.config.email.to", val)}
        cc={formData.variant?.config?.email?.cc || []}
        onCcChange={(val) => handleFormChange("variant.config.email.cc", val)}
      />
    </div>
  );
};

export default AnalysisPlan;
