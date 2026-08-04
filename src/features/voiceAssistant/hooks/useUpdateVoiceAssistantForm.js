import { SYSTEM_DEFAULT_PROVIDER } from "@/features/numberPool/utils/constants";

import { VARIANT_TYPE } from "@/features/voiceAssistant/utils/constants";
import { updateAssistantSchema } from "@/features/voiceAssistant/utils/createVoiceAssistantValidation";
import { DEFAULT_STRUCTURED_DATA } from "@/features/voiceAssistant/utils/defaultStructuredData";
import {
  callInsightPlanToArray,
  callInsightPlanToObject,
  extractVariableNames,
  getToolIds,
  normalizeVariableSyntax,
  sanitizeStructuredData,
} from "@/features/voiceAssistant/utils/voiceAssistantHelpers";
import { zodResolver } from "@hookform/resolvers/zod";
import { useCallback, useMemo } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";


const mergeWithExtracted = (existing, extracted, makeNew) =>
  [
    ...existing,
    ...extracted
      .filter((name) => !existing.some((v) => v.name === name))
      .map(makeNew),
  ].filter((v) => v.isDefault || extracted.includes(v.name));

/**
 * Builds react-hook-form defaultValues from raw API assistant data.
 */
const buildDefaultValues = (data) => {
  const isCustom = data.variant?.type === VARIANT_TYPE.custom;
  const extracted = extractVariableNames(data.agent?.systemPrompt);

  return {
    name: data.name || "",
    variant: {
      type: data.variant?.type || VARIANT_TYPE.abandonedCart,
      config: {
        email: {
          enable: Boolean(data.variant?.config?.email?.enable),
          prompt: data.variant?.config?.email?.prompt || "",
          htmlTemplate: data.variant?.config?.email?.htmlTemplate || "",
          to: data.variant?.config?.email?.to || [],
          cc: data.variant?.config?.email?.cc || [],
        },
        inputSchema: !isCustom
          ? []
          : mergeWithExtracted(
              data.variant?.config?.inputSchema?.map((v) => ({
                name: v.name,
                isRequired: v.isRequired,
                isDefault: v.isDefault || false,
              })) || [],
              extracted,
              (name) => ({ name, isRequired: false, isDefault: false }),
            ),
        variableSchema: isCustom
          ? []
          : mergeWithExtracted(
              (() => {
                const props =
                  data.variant?.config?.variableSchema?.properties || {};
                const required =
                  data.variant?.config?.variableSchema?.required || [];
                return Object.entries(props).map(([name, def]) => ({
                  name,
                  type: def.type || "string",
                  description: def.description || "",
                  isRequired: required.includes(name),
                }));
              })(),
              extracted,
              (name) => ({
                name,
                type: "string",
                description: "",
                isRequired: false,
              }),
            ),
        ...(data.variant?.type === VARIANT_TYPE.abandonedCart
          ? {
              abandoned_cart: {
                paymentPlan: {
                  mode:
                    data.variant?.config?.abandoned_cart?.paymentPlan?.mode ||
                    "",
                  additionalFee: {
                    cod:
                      data.variant?.config?.abandoned_cart?.paymentPlan
                        ?.additionalFee?.cod ?? 0,
                  },
                },
              },
            }
          : {}),
        ...(data.variant?.type === VARIANT_TYPE.addressVerification
          ? {
              address_verification: {
                minDays:
                  data.variant?.config?.address_verification?.minDays ?? null,
                maxDays:
                  data.variant?.config?.address_verification?.maxDays ?? null,
                supportContacts: {
                  phoneNumber:
                    data.variant?.config?.address_verification?.supportContacts
                      ?.phoneNumber ?? "",
                  email:
                    data.variant?.config?.address_verification?.supportContacts
                      ?.email ?? "",
                },
              },
            }
          : {}),
        ...(data.variant?.type === VARIANT_TYPE.codToPrepaid
          ? {
              cod_to_prepaid: {
                paymentLinkValidity:
                  data.variant?.config?.cod_to_prepaid?.paymentLinkValidity ??
                  null,
                codFee: data.variant?.config?.cod_to_prepaid?.codFee ?? null,
                supportContacts: {
                  phoneNumber:
                    data.variant?.config?.cod_to_prepaid?.supportContacts
                      ?.phoneNumber ?? "",
                  email:
                    data.variant?.config?.cod_to_prepaid?.supportContacts
                      ?.email ?? "",
                },
              },
            }
          : {}),
      },
    },
    agent: {
      identity: {
        voice: data.agent?.identity?.voice || "",
        name: data.agent?.identity?.name || "",
        gender: data.agent?.identity?.gender || "",
      },
      tools: data.agent?.tools || [],
      toolPayload: data.agent?.toolPayload || {},
      systemPrompt: data.agent?.systemPrompt || "",
      firstMessage: data.agent?.firstMessage || "",
      endMessage: data.agent?.endMessage || "",
    },
    icpContext: {
      language: data.icpContext?.language || "hinglish",
      targetAudience: data.icpContext?.targetAudience || [],
      targetAgeGroups: data.icpContext?.targetAgeGroups || [],
      locationTiers: data.icpContext?.locationTiers || [],
    },
    knowledgeBase: {
      faq: data.knowledgeBase?.faq || [],
      documents: data.knowledgeBase?.documents || [],
    },
    analysisPlan: {
      successCriteriaPlanEnabled: Boolean(
        data.analysisPlan?.successCriteriaPlan?.trim(),
      ),
      successCriteriaPlan: data.analysisPlan?.successCriteriaPlan || "",
      summaryPlanEnabled: Boolean(data.analysisPlan?.summaryPlan?.trim()),
      summaryPlan: data.analysisPlan?.summaryPlan || "",
      callInsightPlan: callInsightPlanToArray(
        sanitizeStructuredData(data.analysisPlan?.callInsightPlan),
      ),
    },
    // Non-validated fields kept in form for convenience
    _id: data._id,
    direction: data.direction || "",
    telephony: {
      outbound: data.telephony?.outbound?._id || null,
      inbound: data.telephony?.inbound?._id || null,
      // Detect system default provider: telephony object exists but has no _id
      provider: (() => {
        const dir = data.direction || "";
        const active =
          dir === "outbound"
            ? data.telephony?.outbound
            : data.telephony?.inbound;
        return active && !active._id ? SYSTEM_DEFAULT_PROVIDER : "";
      })(),
    },
  };
};

export const useUpdateVoiceAssistantForm = (rawApiData) => {
  const voices = useSelector(
    (state) => state.voiceAssistant.voices?.data || [],
  );
  const defaultValues = useMemo(
    () => (rawApiData ? buildDefaultValues(rawApiData) : null),
    [rawApiData],
  );

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    getValues,
    trigger,
    formState: { errors, isSubmitting, isDirty },
  } = useForm({
    resolver: zodResolver(updateAssistantSchema),
    values: defaultValues ?? undefined,
    mode: "onSubmit",
  });

  const formData = watch();

  const handleFormChange = useCallback(
    (path, value) => {
      setValue(path, value, { shouldDirty: true });
    },
    [setValue],
  );

  const handleVoiceChange = useCallback(
    (voiceSlug) => {
      const voice = voices.find((v) => v.slug === voiceSlug);
      if (!voice) return;
      setValue("agent.identity.voice", voice.slug, { shouldDirty: true });
      setValue("agent.identity.name", voice.name, { shouldDirty: true });
      setValue("agent.identity.gender", voice.gender, { shouldDirty: true });
    },
    [voices, setValue],
  );

  const toggleIcpValue = useCallback(
    (field, value) => {
      const current = getValues(`icpContext.${field}`) || [];
      const updated = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      setValue(`icpContext.${field}`, updated, { shouldDirty: true });
    },
    [getValues, setValue],
  );

  const addFaq = useCallback(() => {
    const current = getValues("knowledgeBase.faq") || [];
    setValue("knowledgeBase.faq", [...current, { question: "", answer: "" }], { shouldDirty: true });
  }, [getValues, setValue]);

  const removeFaq = useCallback(
    (index) => {
      const current = getValues("knowledgeBase.faq") || [];
      setValue(
        "knowledgeBase.faq",
        current.filter((_, i) => i !== index),
        { shouldDirty: true },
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
        { shouldDirty: true },
      );
    },
    [getValues, setValue],
  );

  const buildPayload = useCallback(() => {
    const data = getValues();
    const isCustom = data.variant?.type === VARIANT_TYPE.custom;
    const isAbandonedCart = data.variant?.type === VARIANT_TYPE.abandonedCart;
    const isCodToPrepaid = data.variant?.type === VARIANT_TYPE.codToPrepaid;
    const isAddressVerification =
      data.variant?.type === VARIANT_TYPE.addressVerification;

    return {
      name: data.name,
      variant: {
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
          ...(!isCustom
            ? (() => {
                const rows = (data.variant.config?.variableSchema || []).filter(
                  (v) => v.name?.trim(),
                );
                return {
                  variableSchema: {
                    properties: Object.fromEntries(
                      rows.map((v) => [
                        v.name.trim(),
                        {
                          type: v.type || "string",
                          description: v.description || "",
                        },
                      ]),
                    ),
                    required: rows
                      .filter((v) => v.isRequired)
                      .map((v) => v.name.trim()),
                  },
                };
              })()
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
          email: {
            enable: Boolean(data.variant.config?.email?.enable),
            prompt: data.variant.config?.email?.enable
              ? data.variant.config.email.prompt || ""
              : "",
            htmlTemplate: data.variant.config?.email?.enable
              ? data.variant.config.email.htmlTemplate || ""
              : "",
            to: data.variant.config?.email?.enable
              ? data.variant.config.email.to || []
              : [],
            cc: data.variant.config?.email?.enable
              ? data.variant.config.email.cc || []
              : [],
          },
        },
      },
      agent: {
        identity: data.agent.identity,
        tools: getToolIds(data.agent.tools),
        toolPayload: data.agent.toolPayload || {},
        systemPrompt: normalizeVariableSyntax(data.agent.systemPrompt || ""),
        firstMessage: data.agent.firstMessage || "",
        endMessage: data.agent.endMessage || "",
      },
      icpContext: data.icpContext,
      knowledgeBase: {
        faq: (data.knowledgeBase?.faq || [])
          .map((f) => ({
            question: f.question.trim(),
            answer: f.answer.trim(),
          }))
          .filter((f) => f.question && f.answer),
        documents: data.knowledgeBase?.documents || [],
      },
      analysisPlan: {
        successCriteriaPlan: data.analysisPlan?.successCriteriaPlan || "",
        summaryPlan: data.analysisPlan?.summaryPlan || "",
        callInsightPlan: {
          ...DEFAULT_STRUCTURED_DATA,
          ...sanitizeStructuredData(
            callInsightPlanToObject(data.analysisPlan?.callInsightPlan),
          ),
        },
      },
      telephony: {
        outbound:
          data.telephony?.provider === SYSTEM_DEFAULT_PROVIDER
            ? null
            : data.telephony?.outbound || null,
        inbound: data.telephony?.inbound || null,
      },
    };
  }, [getValues]);

  const onSaveError = useCallback(() => {
    const result = updateAssistantSchema.safeParse(getValues());
    if (result.success) return;
    const hasIdentityError = result.error.issues.some((i) =>
      i.path.includes("identity"),
    );
    const message = hasIdentityError
      ? "Please select a voice to continue"
      : result.error.issues[0]?.message ??
        "Please fill in all required fields correctly.";
    toast.error(message);
  }, [getValues]);

  return {
    formData,
    errors,
    isSubmitting,
    isDirty,
    handleSubmit,
    onSaveError,
    handleFormChange,
    handleVoiceChange,
    toggleIcpValue,
    addFaq,
    removeFaq,
    updateFaq,
    buildPayload,
    register,
    setValue,
    getValues,
    trigger,
    reset,
  };
};
