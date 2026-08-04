import { routes } from "@/app/routes/paths";
import { fetchPurchasedNumbersApi } from "@/features/numberPool/store/numberPoolSlice";
import { SYSTEM_DEFAULT_PROVIDER } from "@/features/numberPool/utils/constants";
import InboundCallSetupModal from "@/features/voiceAssistant/components/InboundCallSetupModal";
import PublishButton from "@/features/voiceAssistant/components/PublishButton";
import AddressDeliveryConfig from "@/features/voiceAssistant/components/shared/AddressDeliveryConfig";
import AnalysisPlan from "@/features/voiceAssistant/components/shared/AnalysisPlan";
import CodToPrepaidOffer from "@/features/voiceAssistant/components/shared/CodToPrepaidOffer";
import CustomInstructions from "@/features/voiceAssistant/components/shared/CustomInstructions";
import InputSchemaCard from "@/features/voiceAssistant/components/shared/InputSchemaCard";
import KnowledgeBase from "@/features/voiceAssistant/components/shared/KnowledgeBase";
import NumberSelector from "@/features/voiceAssistant/components/shared/NumberSelector";
import Preferences from "@/features/voiceAssistant/components/shared/Preferences";
import ToolsOptions from "@/features/voiceAssistant/components/shared/ToolsOptions";
import VariableSchemaCard from "@/features/voiceAssistant/components/shared/VariableSchemaCard";
import VoiceAssistantDetailsSkeleton from "@/features/voiceAssistant/components/shared/VoiceAssistantDetailsSkeleton";
import VoiceAssistantIdentity from "@/features/voiceAssistant/components/shared/VoiceAssistantIdentity";
import TestButton from "@/features/voiceAssistant/components/TestButton";
import VoiceAssistantSettings from "@/features/voiceAssistant/components/VoiceAssistantSettings";
import { useUpdateVoiceAssistantForm } from "@/features/voiceAssistant/hooks/useUpdateVoiceAssistantForm";
import {
  updateVoiceAssistantAPI,
  voiceAssistantDetailsApi,
} from "@/features/voiceAssistant/store/voiceAssistantSlice";
import {
  VARIANT_TYPE,
  VARIANTS,
  VOICE_ASSISTANT_TABS,
} from "@/features/voiceAssistant/utils/constants";
import { cn } from "@/lib/utils";
import UnsavedChangesModal from "@/shared/components/UnsavedChangesModal";
import { useUnsavedChanges } from "@/shared/hooks/useUnsavedChanges";
import { Badge } from "@/shared/ui/badge";
import { Button } from "@/shared/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/shared/ui/tabs";
import {
  BookOpen,
  FileText,
  Fingerprint,
  Gift,
  NotepadTextDashed,
  Phone,
  PhoneIncoming,
  PhoneOutgoing,
  Settings2,
  SlidersHorizontal,
  Users,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

const ICON_MAP = {
  Fingerprint,
  Users,
  BookOpen,
  Settings2,
  FileText,
  Phone,
  Gift,
  NotepadTextDashed,
};

const VoiceAssistantDetailsPage = () => {
  const { assistantId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const purchasedNumbers = useSelector(
    (state) => state.numberPool.purchasedNumbers.data || [],
  );

  const [rawApiData, setRawApiData] = useState(null);
  const [isFetching, setIsFetching] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState(null);
  const [isInboundModalOpen, setIsInboundModalOpen] = useState(false);

  const {
    formData,
    isDirty,
    handleSubmit,
    handleFormChange,
    handleVoiceChange,
    toggleIcpValue,
    addFaq,
    removeFaq,
    updateFaq,
    buildPayload,
    onSaveError,
  } = useUpdateVoiceAssistantForm(rawApiData);

  const { blocker } = useUnsavedChanges(isDirty);

  const inboundTelephonyId = formData.telephony?.inbound;
  const outboundTelephonyId = formData.telephony?.outbound;

  const inboundNumber =
    rawApiData?.telephony?.inbound?.number ??
    (inboundTelephonyId
      ? purchasedNumbers.find((n) => n._id === inboundTelephonyId)?.number
      : null);

  const outboundNumber =
    rawApiData?.telephony?.outbound?.number ??
    (outboundTelephonyId
      ? purchasedNumbers.find((n) => n._id === outboundTelephonyId)?.number
      : purchasedNumbers.find((n) => n.provider === SYSTEM_DEFAULT_PROVIDER)
          ?.number);

  const copyNumber = (number) => {
    if (number) navigator.clipboard.writeText(number);
  };

  useEffect(() => {
    if (assistantId) {
      fetchAssistant();
      dispatch(fetchPurchasedNumbersApi());
    } else {
      navigate(routes.wk.voiceAssistant.index);
    }
  }, [assistantId]);

  useEffect(() => {
    if (!isFetching && !rawApiData) {
      navigate(routes.wk.voiceAssistant.index);
    }
  }, [isFetching, rawApiData, navigate]);

  const fetchAssistant = async () => {
    setIsFetching(true);
    try {
      const res = await dispatch(voiceAssistantDetailsApi(assistantId));
      if (res?.data?.data) {
        setRawApiData(res.data.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsFetching(false);
    }
  };

  const onValidSubmit = async () => {
    setIsSaving(true);
    try {
      const payload = buildPayload();
      const res = await dispatch(
        updateVoiceAssistantAPI(formData._id, payload),
      );
      if (res.status === 200) {
        fetchAssistant();
      }
    } catch (e) {
      console.error("Failed to update", e);
    } finally {
      setIsSaving(false);
    }
  };

  const handleSave = handleSubmit(onValidSubmit, onSaveError);

  const isCustom = useMemo(
    () => formData.variant?.type === VARIANT_TYPE.custom,
    [formData.variant?.type],
  );

  const hasSystemPrompt = useMemo(
    () => !!formData.agent?.systemPrompt?.trim(),
    [formData.agent?.systemPrompt],
  );

  const isCodToPrepaid = useMemo(
    () => formData.variant?.type === VARIANT_TYPE.codToPrepaid,
    [formData.variant?.type],
  );

  const isAddressVerification = useMemo(
    () => formData.variant?.type === VARIANT_TYPE.addressVerification,
    [formData.variant?.type],
  );

  const isAbandonedCart = useMemo(
    () => formData.variant?.type === VARIANT_TYPE.abandonedCart,
    [formData.variant?.type],
  );

  // Set tab AFTER data is ready
  useEffect(() => {
    if (formData?.variant?.type) {
      setActiveTab(isCustom || hasSystemPrompt ? "instructions" : "identity");
    }
  }, [formData?.variant?.type, isCustom, hasSystemPrompt]);

  if (isFetching) {
    return <VoiceAssistantDetailsSkeleton />;
  }

  if (!rawApiData) return null;

  return (
    <div className="flex h-full w-full flex-col overflow-hidden font-sans text-foreground">
      {/* Main Container */}
      <main className="flex h-full w-full flex-1 flex-col overflow-auto xl:overflow-hidden px-4 py-2">
        {/* Toolbar */}
        <div className="flex shrink-0 items-center justify-between gap-2 py-3">
          <div className="flex gap-1">
            {inboundNumber && (
              <Button
                variant="outline"
                size="sm"
                className="rounded-full"
                onClick={() => setIsInboundModalOpen(true)}
              >
                <PhoneIncoming className="h-3.5 w-3.5" />
                {inboundNumber}
              </Button>
            )}
            {outboundNumber && (
              <Button
                variant="outline"
                size="sm"
                className="rounded-full"
                onClick={() => copyNumber(outboundNumber)}
              >
                <PhoneOutgoing className="h-3.5 w-3.5" />
                {outboundNumber}
              </Button>
            )}
            {formData?.variant?.type &&
              (() => {
                const variant = VARIANTS.find(
                  (v) => v.id === formData.variant.type,
                );
                return (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium text-foreground">
                    {variant?.icon && <span>{variant.icon}</span>}
                    {variant?.title ?? formData.variant.type.replace(/_/g, " ")}
                  </span>
                );
              })()}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {isDirty && (
              <Badge
                variant="outline"
                className="border-amber-400 text-amber-600 dark:text-amber-400"
              >
                Unsaved changes
              </Badge>
            )}

            <TestButton assistantData={formData} />

            <VoiceAssistantSettings formData={formData} isCustom={isCustom} />

            <PublishButton isLoading={isSaving} onClick={handleSave} />
          </div>
        </div>

        {/* Content Block */}
        <div className="mt-2 flex flex-col xl:flex-row flex-1 xl:overflow-hidden rounded-xl border border-border bg-background">
          {/* Left Column */}
          <div className="flex flex-col xl:flex-1 overflow-hidden">
            <Tabs
              value={activeTab}
              onValueChange={setActiveTab}
              className="flex flex-col xl:flex-1 overflow-hidden gap-0"
            >
              {/* Tab Bar */}
              {(() => {
                const tabs = VOICE_ASSISTANT_TABS.filter(
                  (t) =>
                    (!t.variantOnly ||
                      t.variantOnly === formData.variant?.type ||
                      (t.value === "instructions" && hasSystemPrompt)) &&
                    !t.excludeVariants?.includes(formData.variant?.type),
                );
                return (
                  <TabsList className="flex w-full h-auto px-4 py-3 bg-muted/40 rounded-none border-b border-border gap-2 justify-start overflow-x-auto flex-nowrap">
                    {tabs.map((tab) => {
                      const IconComponent = ICON_MAP[tab.icon];
                      return (
                        <TabsTrigger
                          key={tab.value}
                          value={tab.value}
                          className={cn(
                            "flex items-center gap-1.5 px-3.5 py-1.5 h-auto rounded-full",
                            "text-muted-foreground font-medium text-sm",
                            "bg-background border border-border",
                            "shadow-sm transition-all duration-200",
                            "hover:border-current",
                            "data-[state=active]:shadow-md",
                            tab.text,
                            tab.activePill,
                          )}
                        >
                          {IconComponent && (
                            <IconComponent className="hidden sm:block h-4 w-4 shrink-0" />
                          )}
                          <span>{tab.label}</span>
                        </TabsTrigger>
                      );
                    })}
                  </TabsList>
                );
              })()}

              {/* Tab Content */}
              <div className="overflow-y-auto xl:flex-1 bg-background p-6 scroll-smooth">
                <div className="mx-auto max-w-4xl">
                  <TabsContent value="identity">
                    <VoiceAssistantIdentity
                      readOnly
                      assistantName={formData.name}
                      onNameChange={() => {}}
                      selectedVoiceId={formData.agent?.identity?.voice}
                      onVoiceChange={handleVoiceChange}
                      icpLanguage={formData.icpContext?.language || "hinglish"}
                      onLanguageChange={(val) =>
                        handleFormChange("icpContext.language", val)
                      }
                      firstMessage={formData.agent?.firstMessage || ""}
                      onFirstMessageChange={(val) =>
                        handleFormChange("agent.firstMessage", val)
                      }
                      endMessage={formData.agent?.endMessage || ""}
                      onEndMessageChange={(val) =>
                        handleFormChange("agent.endMessage", val)
                      }
                    />
                  </TabsContent>

                  {isAbandonedCart && (
                    <TabsContent value="audience">
                      <Preferences
                        icpAudience={formData.icpContext?.targetAudience || []}
                        onAudienceToggle={(val) =>
                          toggleIcpValue("targetAudience", val)
                        }
                        icpAgeGroups={
                          formData.icpContext?.targetAgeGroups || []
                        }
                        onAgeGroupToggle={(val) =>
                          toggleIcpValue("targetAgeGroups", val)
                        }
                        icpLocationTiers={
                          formData.icpContext?.locationTiers || []
                        }
                        onLocationTierToggle={(val) =>
                          toggleIcpValue("locationTiers", val)
                        }
                        mode={
                          formData.variant?.config?.abandoned_cart?.paymentPlan
                            ?.mode || ""
                        }
                        onModeChange={(val) =>
                          handleFormChange(
                            "variant.config.abandoned_cart.paymentPlan.mode",
                            val,
                          )
                        }
                        codFee={
                          formData.variant?.config?.abandoned_cart?.paymentPlan
                            ?.additionalFee?.cod ?? null
                        }
                        onCodFeeChange={(val) =>
                          handleFormChange(
                            "variant.config.abandoned_cart.paymentPlan.additionalFee.cod",
                            val,
                          )
                        }
                      />
                    </TabsContent>
                  )}

                  {isCodToPrepaid && (
                    <TabsContent value="offer">
                      <CodToPrepaidOffer
                        offer={formData.variant?.config?.cod_to_prepaid || {}}
                        onChange={(val) =>
                          handleFormChange("variant.config.cod_to_prepaid", val)
                        }
                      />
                    </TabsContent>
                  )}

                  {isAddressVerification && (
                    <TabsContent value="verification">
                      <AddressDeliveryConfig
                        variant="address_verification"
                        config={
                          formData.variant?.config?.address_verification || {}
                        }
                        onChange={(val) =>
                          handleFormChange(
                            "variant.config.address_verification",
                            val,
                          )
                        }
                      />
                    </TabsContent>
                  )}

                  {(isCustom || hasSystemPrompt) && (
                    <TabsContent value="instructions">
                      <CustomInstructions
                        hideVariables
                        systemPrompt={formData.agent?.systemPrompt || ""}
                        inputSchema={
                          formData.variant?.config?.inputSchema || []
                        }
                        variableSchema={
                          formData.variant?.config?.variableSchema || []
                        }
                        useVariableSchema={!isCustom && hasSystemPrompt}
                        onFormChange={handleFormChange}
                      />
                    </TabsContent>
                  )}

                  <TabsContent value="knowledge">
                    <KnowledgeBase
                      faqRows={formData.knowledgeBase?.faq || []}
                      onFaqRowsChange={(rows) =>
                        handleFormChange("knowledgeBase.faq", rows)
                      }
                      addFaq={addFaq}
                      removeFaq={removeFaq}
                      updateFaq={updateFaq}
                    />
                  </TabsContent>

                  <TabsContent value="analysis">
                    <AnalysisPlan
                      formData={formData}
                      handleFormChange={handleFormChange}
                    />
                  </TabsContent>

                  <TabsContent value="number">
                    <div className="space-y-6">
                      <NumberSelector
                        direction="outbound"
                        selectedId={outboundTelephonyId}
                        onSelect={(id) =>
                          handleFormChange("telephony.outbound", id)
                        }
                        onProviderChange={(p) =>
                          handleFormChange("telephony.provider", p)
                        }
                      />
                      {rawApiData?.telephony?.inbound && (
                        <NumberSelector
                          direction="inbound"
                          selectedId={inboundTelephonyId}
                          onSelect={(id) =>
                            handleFormChange("telephony.inbound", id)
                          }
                          onProviderChange={() => {}}
                        />
                      )}
                    </div>
                  </TabsContent>
                </div>
              </div>
            </Tabs>
          </div>

          {/* Right Column: Context Area */}
          <div className="z-10 flex w-full xl:w-96 shrink-0 flex-col border-t xl:border-t-0 xl:border-l border-border bg-background">
            <div className="flex items-center gap-2 border-b border-border bg-muted/40 px-4 py-[19px]">
              <SlidersHorizontal className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-semibold tracking-widest text-muted-foreground">
                Context
              </span>
            </div>

            <div className="space-y-6 xl:overflow-y-auto xl:flex-1 bg-muted/20 p-4 scroll-smooth">
              {/* Variables Card */}
              {isCustom && (
                <InputSchemaCard
                  inputSchema={formData.variant?.config?.inputSchema || []}
                  onChange={(updated) =>
                    handleFormChange("variant.config.inputSchema", updated)
                  }
                />
              )}

              {/* Variable Schema Card */}
              {!isCustom && hasSystemPrompt && (
                <VariableSchemaCard
                  variableSchema={
                    formData.variant?.config?.variableSchema || []
                  }
                  onChange={(updated) =>
                    handleFormChange("variant.config.variableSchema", updated)
                  }
                />
              )}

              {/* Tools Block */}
              <ToolsOptions
                selectedTools={formData.agent?.tools}
                onToolsChange={(t) => handleFormChange("agent.tools", t)}
                toolPayload={formData.agent?.toolPayload}
                onToolPayloadChange={(p) =>
                  handleFormChange("agent.toolPayload", p)
                }
              />
            </div>
          </div>
        </div>
      </main>
      <InboundCallSetupModal
        isOpen={isInboundModalOpen}
        onClose={() => setIsInboundModalOpen(false)}
        phoneNumber={inboundNumber}
        copyNumber={() => copyNumber(inboundNumber)}
      />

      <UnsavedChangesModal
        open={blocker.state === "blocked"}
        onLeave={blocker.proceed}
        onStay={blocker.reset}
      />
    </div>
  );
};

export default VoiceAssistantDetailsPage;
