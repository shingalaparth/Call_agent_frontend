import { routes } from "@/app/routes/paths";
import AddressDeliveryConfig from "@/features/voiceAssistant/components/shared/AddressDeliveryConfig";
import CodToPrepaidOffer from "@/features/voiceAssistant/components/shared/CodToPrepaidOffer";
import Preferences from "@/features/voiceAssistant/components/shared/Preferences";
import CustomInstructions from "@/features/voiceAssistant/components/shared/CustomInstructions";
import DirectionSelector from "@/features/voiceAssistant/components/shared/DirectionSelector";
import NumberSelector from "@/features/voiceAssistant/components/shared/NumberSelector";
import VariantSelector from "@/features/voiceAssistant/components/shared/VariantSelector";
import VoiceAssistantIdentity from "@/features/voiceAssistant/components/shared/VoiceAssistantIdentity";
import { useCreateVoiceAssistantForm } from "@/features/voiceAssistant/hooks/useCreateVoiceAssistantForm";
import { createVoiceAssistantAPI } from "@/features/voiceAssistant/store/voiceAssistantSlice";
import { VARIANTS } from "@/features/voiceAssistant/utils/constants";
import { Button } from "@/shared/ui/button";
import { Loader2 } from "lucide-react";
import { Fragment, useMemo, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

const CreateVoiceAssistantPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { createVoiceAssistant } = useSelector((state) => state.voiceAssistant);

  const [currentStep, setCurrentStep] = useState(0);

  const {
    formData,
    handleFormChange,
    handleDirectionChange,
    handleVoiceChange,
    toggleIcpValue,
    handleVariantChange,
    validateStep,
    buildPayload,
  } = useCreateVoiceAssistantForm();

  const isSubmitting = createVoiceAssistant?.loading;

  const direction = formData.direction;
  const variant = formData.variant?.type;

  const steps = useMemo(() => {
    if (direction === "inbound") {
      return ["Type", "Identity", "Instructions", "Number"];
    }
    const variantStep =
      VARIANTS.find((v) => v.id === variant)?.step ?? "Instructions";
    return ["Type", "Identity", variantStep];
  }, [direction, variant]);

  const goNext = () => {
    const result = validateStep(currentStep, variant);
    if (!result.valid) {
      return;
    }
    setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
  };

  const goBack = () => {
    if (currentStep === 0 && direction) {
      handleDirectionChange("");
      return;
    }
    setCurrentStep((prev) => Math.max(prev - 1, 0));
  };

  const onSubmit = async () => {
    const payload = buildPayload();
    const res = await dispatch(createVoiceAssistantAPI(payload));
    if (res.status === 200) {
      const createdId = res?.data?.data?.assistantId;
      if (createdId) {
        navigate(routes.wk.voiceAssistant.details(createdId));
      } else {
        navigate(routes.wk.voiceAssistant.index);
      }
    }
  };

  const handleFormSubmit = (e) => {
    e?.preventDefault?.();
    const result = validateStep(currentStep, variant);
    if (!result.valid) {
      return;
    }
    onSubmit();
  };

  const handleDirectionSelect = (newDirection) => {
    handleDirectionChange(newDirection);
    if (newDirection === "inbound") {
      setCurrentStep(1);
    }
  };

  const stepContentMap = {
    Type: direction ? (
      <VariantSelector
        variant={variant}
        onVariantChange={handleVariantChange}
        direction={direction}
      />
    ) : (
      <DirectionSelector
        direction={direction}
        onDirectionChange={handleDirectionSelect}
      />
    ),
    Identity: (
      <VoiceAssistantIdentity
        assistantName={formData.name}
        onNameChange={(val) => handleFormChange("name", val)}
        selectedVoiceId={formData.agent?.identity?.voice}
        onVoiceChange={handleVoiceChange}
        icpLanguage={formData.icpContext?.language || "hinglish"}
        onLanguageChange={(val) => handleFormChange("icpContext.language", val)}
        firstMessage={formData.agent?.firstMessage || ""}
        onFirstMessageChange={(val) =>
          handleFormChange("agent.firstMessage", val)
        }
        endMessage={formData.agent?.endMessage || ""}
        onEndMessageChange={(val) => handleFormChange("agent.endMessage", val)}
      />
    ),
    Preferences: (
      <Preferences
        icpAudience={formData.icpContext?.targetAudience || []}
        onAudienceToggle={(val) => toggleIcpValue("targetAudience", val)}
        icpAgeGroups={formData.icpContext?.targetAgeGroups || []}
        onAgeGroupToggle={(val) => toggleIcpValue("targetAgeGroups", val)}
        icpLocationTiers={formData.icpContext?.locationTiers || []}
        onLocationTierToggle={(val) => toggleIcpValue("locationTiers", val)}
        mode={formData.variant?.config?.abandoned_cart?.paymentPlan?.mode || ""}
        onModeChange={(val) =>
          handleFormChange(
            "variant.config.abandoned_cart.paymentPlan.mode",
            val,
          )
        }
        codFee={
          formData.variant?.config?.abandoned_cart?.paymentPlan?.additionalFee
            ?.cod ?? 0
        }
        onCodFeeChange={(val) =>
          handleFormChange(
            "variant.config.abandoned_cart.paymentPlan.additionalFee.cod",
            val,
          )
        }
      />
    ),
    Offer: (
      <CodToPrepaidOffer
        offer={formData.variant?.config?.cod_to_prepaid || {}}
        onChange={(val) =>
          handleFormChange("variant.config.cod_to_prepaid", val)
        }
      />
    ),
    Verification: (
      <AddressDeliveryConfig
        variant="address_verification"
        config={formData.variant?.config?.address_verification || {}}
        onChange={(val) =>
          handleFormChange("variant.config.address_verification", val)
        }
      />
    ),
    Instructions: (
      <CustomInstructions
        systemPrompt={formData.agent?.systemPrompt || ""}
        inputSchema={formData.variant?.config?.inputSchema || []}
        onFormChange={handleFormChange}
      />
    ),
    Number: (
      <NumberSelector
        direction={direction}
        selectedId={formData.telephony?.inbound}
        onSelect={(id) => handleFormChange("telephony.inbound", id)}
        onProviderChange={(p) => handleFormChange("telephony.provider", p)}
      />
    ),
  };

  const isLastStep = currentStep === steps.length - 1;

  return (
    <div className="h-full overflow-hidden">
      <div className="h-full mx-auto flex max-w-4xl flex-col gap-2">
        {/* Header */}
        <div className="space-y-5">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground">
                Create Voice Assistant
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Set up your assistant&apos;s type, voice, audience and
                knowledge.
              </p>
            </div>
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate(routes.wk.voiceAssistant.index)}
            >
              Cancel
            </Button>
          </div>

          {/* Step indicator */}
          <div className="space-y-3">
            <div className="flex w-full items-center overflow-x-auto">
              {steps.map((step, index) => (
                <Fragment key={step}>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <div
                      className={[
                        "flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-all",
                        index <= currentStep
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "bg-muted text-muted-foreground",
                      ].join(" ")}
                    >
                      {index + 1}
                    </div>
                    <span
                      className={[
                        "text-xs font-medium whitespace-nowrap",
                        index <= currentStep
                          ? "text-foreground"
                          : "text-muted-foreground",
                      ].join(" ")}
                    >
                      {step}
                    </span>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={[
                        "mx-2 h-px flex-1 min-w-2",
                        index < currentStep ? "bg-primary" : "bg-border",
                      ].join(" ")}
                    />
                  )}
                </Fragment>
              ))}
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
              <div
                className="h-full bg-primary transition-all duration-500 ease-in-out"
                style={{
                  width: `${((currentStep + 1) / steps.length) * 100}%`,
                }}
              />
            </div>
          </div>
        </div>

        <div className="h-full overflow-y-auto">
          {/* Step Content */}
          {stepContentMap[steps[currentStep]]}
        </div>
        {/* Footer */}
        <div className="flex items-center justify-between border-t border-border pt-3">
          <Button
            type="button"
            variant="outline"
            onClick={goBack}
            disabled={(currentStep === 0 && !direction) || isSubmitting}
          >
            Back
          </Button>
          <div>
            {isLastStep ? (
              <Button
                type="button"
                onClick={handleFormSubmit}
                disabled={isSubmitting}
                className="min-w-[160px]"
              >
                {isSubmitting && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                {isSubmitting ? "Creating…" : "Create assistant"}
              </Button>
            ) : (
              <Button type="button" onClick={goNext} disabled={isSubmitting}>
                Next
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateVoiceAssistantPage;
