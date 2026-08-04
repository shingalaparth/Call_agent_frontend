import { VARIANT_TYPE } from "@/features/voiceAssistant/utils/constants";
import { stepSchemas } from "@/features/voiceAssistant/utils/createVoiceAssistantValidation";
import { getToolIds, normalizeVariableSyntax } from "@/features/voiceAssistant/utils/voiceAssistantHelpers";
import { stripEmpty } from "@/shared/utils/common";
import { useCallback, useMemo } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";

export const useCreateVoiceAssistantForm = () => {
  const voices = useSelector(
    (state) => state.voiceAssistant.voices?.data || [],
  );
  const workspaceDetail = useSelector(
    (state) => state.workspace.workspaceDetail,
  );

  const defaultValues = useMemo(
    () => ({
      direction: "",
      name: "",
      variant: {
        type: "",
        config: {
          email: { enable: false, prompt: "" },
          abandoned_cart: {
            paymentPlan: { mode: "", additionalFee: { cod: 0 } },
          },
          cod_to_prepaid: {
            paymentLinkValidity: null,
            codFee: null,
            supportContacts: { phoneNumber: "", email: "" },
          },
          address_verification: {
            minDays: null,
            maxDays: null,
            supportContacts: { phoneNumber: "", email: "" },
          },
          inputSchema: [],
        },
      },
      agent: {
        identity: {
          name: "",
          gender: "",
          voice: "",
        },
        tools: [],
        toolPayload: {},
        systemPrompt: "",
        firstMessage: "",
        endMessage: "",
      },
      icpContext: {
        language: "hinglish",
        targetAudience: [],
        targetAgeGroups: [],
        locationTiers: [],
      },
      knowledgeBase: {
        faq: [{ question: "", answer: "" }],
        documents: [],
      },
      analysisPlan: {
        successCriteriaPlanEnabled: false,
        successCriteriaPlan: "",
        summaryPlanEnabled: false,
        summaryPlan: "",
        callInsightPlan: {},
      },
      telephony: {
        outbound: null,
        inbound: null,
        provider: "",
      },
    }),
    [],
  );

  const { register, setValue, watch, reset, getValues, trigger } = useForm({
    defaultValues,
  });

  const formData = watch();

  // ── Convenience setter
  const handleFormChange = useCallback(
    (field, value) => {
      setValue(field, value, { shouldDirty: true });
    },
    [setValue],
  );

  // ── Voice change: auto-update agent.identity fields
  const handleVoiceChange = useCallback(
    (voiceSlug) => {
      const voice = voices.find((v) => v.slug === voiceSlug);
      if (!voice) return;

      setValue("agent.identity.voice", voice.slug);
      setValue("agent.identity.name", voice.name);
      setValue("agent.identity.gender", voice.gender);
    },
    [voices, setValue],
  );

  // ── ICP chip toggles
  const toggleIcpValue = useCallback(
    (field, value) => {
      const current = getValues(`icpContext.${field}`) || [];
      const updated = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      setValue(`icpContext.${field}`, updated);
    },
    [getValues, setValue],
  );

  // ── Direction change: auto-set variant for inbound, reset telephony
  const handleDirectionChange = useCallback(
    (newDirection) => {
      setValue("direction", newDirection);
      setValue("telephony.outbound", null);
      setValue("telephony.inbound", null);
      setValue("telephony.provider", "");
      if (newDirection === "inbound") {
        setValue("variant.type", VARIANT_TYPE.custom);
        setValue("variant.config.inputSchema", []);
        setValue("agent.systemPrompt", "");
      } else {
        setValue("variant.type", "");
      }
    },
    [setValue],
  );

  // ── Variant change: reset relevant fields
  const handleVariantChange = useCallback(
    (newVariant) => {
      setValue("variant.type", newVariant);
      setValue("variant.config.inputSchema", []);
      setValue("agent.systemPrompt", "");
      if (newVariant === VARIANT_TYPE.codToPrepaid) {
        const codFee =
          workspaceDetail?.data?.policyFramework?.codPolicy?.additionalFee
            ?.amount ?? null;
        const supportContacts = workspaceDetail?.data?.supportContacts;
        setValue("variant.config.cod_to_prepaid", {
          paymentLinkValidity: null,
          codFee,
          supportContacts: {
            phoneNumber: supportContacts?.phoneNumber ?? "",
            email: supportContacts?.email ?? "",
          },
        });
      }
      if (newVariant === VARIANT_TYPE.addressVerification) {
        const deliveryTimeline =
          workspaceDetail?.data?.policyFramework?.shippingPolicy
            ?.deliveryTimeline;
        const supportContacts = workspaceDetail?.data?.supportContacts;
        setValue("variant.config.address_verification", {
          minDays: deliveryTimeline?.minDays ?? null,
          maxDays: deliveryTimeline?.maxDays ?? null,
          supportContacts: {
            phoneNumber: supportContacts?.phoneNumber ?? "",
            email: supportContacts?.email ?? "",
          },
        });
      }
    },
    [setValue, workspaceDetail],
  );

  // ── FAQ helpers
  const addFaq = useCallback(() => {
    const current = getValues("knowledgeBase.faq") || [];
    setValue("knowledgeBase.faq", [...current, { question: "", answer: "" }]);
  }, [getValues, setValue]);

  const removeFaq = useCallback(
    (index) => {
      const current = getValues("knowledgeBase.faq") || [];
      setValue(
        "knowledgeBase.faq",
        current.filter((_, i) => i !== index),
      );
    },
    [getValues, setValue],
  );

  const updateFaq = useCallback(
    (index, field, value) => {
      const current = getValues("knowledgeBase.faq") || [];
      setValue(
        "knowledgeBase.faq",
        current.map((row, i) =>
          i === index ? { ...row, [field]: value } : row,
        ),
      );
    },
    [getValues, setValue],
  );

  // ── Per-step validation
  const validateStep = useCallback(
    (stepIndex, variant) => {
      const data = getValues();
      const direction = data.direction;

      const stepsList =
        direction === "inbound"
          ? ["Type", "Identity", "Instructions", "Number"]
          : variant === VARIANT_TYPE.abandonedCart
          ? ["Type", "Identity", "Preferences"]
          : variant === VARIANT_TYPE.codToPrepaid
          ? ["Type", "Identity", "Offer"]
          : variant === VARIANT_TYPE.addressVerification
          ? ["Type", "Identity", "Verification"]
          : ["Type", "Identity", "Instructions"];

      const schemaMap = {
        Type:
          direction === "inbound" ? stepSchemas.direction : stepSchemas.variant,
        Identity: stepSchemas.identity,
        Preferences: stepSchemas.preferences,
        Instructions: stepSchemas.customInstructions,
        Offer: stepSchemas.cod_to_prepaid,
        Verification: stepSchemas.address_verification,
        Number: stepSchemas.number,
      };

      const schema = schemaMap[stepsList[stepIndex]];
      if (!schema) return { valid: true };

      const result = schema.safeParse(data);

      if (result.success) return { valid: true };

      const hasIdentityError = result.error.issues.some((i) =>
        i.path.includes("identity"),
      );

      const message = hasIdentityError
        ? "Please select a voice to continue"
        : result.error.issues[0]?.message ??
          "Please fill in all required fields correctly.";

      toast.error(message);
      return { valid: false };
    },
    [getValues],
  );

  // ── Build payload for API submission
  const buildPayload = useCallback(() => {
    const data = getValues();
    const isCustom = data.variant?.type === VARIANT_TYPE.custom;
    const isAbandonedCart = data.variant?.type === VARIANT_TYPE.abandonedCart;
    const isCodToPrepaid = data.variant?.type === VARIANT_TYPE.codToPrepaid;
    const isAddressVerification =
      data.variant?.type === VARIANT_TYPE.addressVerification;
    const isInbound = data.direction === "inbound";

    const payload = {
      direction: data.direction,
      name: data.name.trim(),
      variant: {
        type: data.variant.type,
        config: {
          ...(isAbandonedCart
            ? {
                abandoned_cart: {
                  paymentPlan: {
                    mode:
                      data.variant.config?.abandoned_cart?.paymentPlan?.mode ||
                      "",
                    ...(["cod", "both"].includes(
                      data.variant.config?.abandoned_cart?.paymentPlan?.mode,
                    )
                      ? {
                          additionalFee: {
                            cod:
                              data.variant.config?.abandoned_cart?.paymentPlan
                                ?.additionalFee?.cod ?? null,
                          },
                        }
                      : {}),
                  },
                },
              }
            : {}),
          ...(isCustom
            ? {
                inputSchema: (data.variant.config?.inputSchema || []).map(
                  (v) => ({
                    name: v.name?.trim(),
                    isRequired: v.isRequired,
                  }),
                ),
              }
            : {}),
          ...(isCodToPrepaid
            ? { cod_to_prepaid: data.variant.config?.cod_to_prepaid || {} }
            : {}),
          ...(isAddressVerification
            ? {
                address_verification:
                  data.variant.config?.address_verification || {},
              }
            : {}),
        },
      },
      agent: {
        identity: data.agent.identity,
        tools: getToolIds(data.agent.tools),
        firstMessage: data.agent.firstMessage || "",
        endMessage: data.agent.endMessage || "",
        ...(isCustom ? { systemPrompt: normalizeVariableSyntax(data.agent.systemPrompt || "") } : {}),
      },
      icpContext: stripEmpty(data.icpContext),
      ...(isInbound
        ? { telephony: { inbound: data.telephony?.inbound || null } }
        : {}),
    };

    return payload;
  }, [getValues]);

  return {
    // react-hook-form API
    register,
    setValue,
    watch,
    reset,
    getValues,
    trigger,

    // Convenience
    formData,
    handleFormChange,

    // Domain helpers
    handleDirectionChange,
    handleVoiceChange,
    toggleIcpValue,
    handleVariantChange,
    addFaq,
    removeFaq,
    updateFaq,
    validateStep,
    buildPayload,
  };
};
