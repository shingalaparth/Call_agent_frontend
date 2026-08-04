import {
  AGE_GROUP_VALUES,
  AUDIENCE_VALUES,
  DIRECTION_VALUES,
  GENDER_VALUES,
  LANGUAGE_VALUES,
  LOCATION_TIER_VALUES,
  PAYMENT_OPTION_VALUES,
  VARIANT_TYPE,
  VARIANT_VALUES,
} from "@/features/voiceAssistant/utils/constants";
import { validateLiquidTemplate } from "@/features/voiceAssistant/utils/voiceAssistantHelpers";
import { z } from "zod";

// ── Sub-schemas

const AgentIdentitySchema = z.object({
  name: z.string().min(1, "Voice name is required"),
  gender: z.enum(GENDER_VALUES, {
    message: "Gender must be male or female",
  }),
  voice: z.string().min(1, "Voice selection is required"),
});

export const PaymentOptionSchema = z.enum(PAYMENT_OPTION_VALUES, {
  message: "Please select a payment option to continue",
});

// ── Abandoned cart config schema
export const AbandonedCartSchema = z.object({
  paymentPlan: z.object({
    mode: PaymentOptionSchema,
    additionalFee: z
      .object({
        cod: z.preprocess(
          (val) => (val === null || val === "" ? undefined : val),
          z
            .number({ error: "COD fee must be a valid number" })
            .min(0, "COD fee cannot be negative")
            .optional(),
        ),
      })
      .optional(),
  }),
});

const ICPContextSchema = z.object({
  targetAgeGroups: z.array(z.enum(AGE_GROUP_VALUES)).optional(),
  locationTiers: z.array(z.enum(LOCATION_TIER_VALUES)).optional(),
  language: z
    .enum(LANGUAGE_VALUES, { message: "Please select a language" })
    .optional(),
  targetAudience: z.array(z.enum(AUDIENCE_VALUES)).optional(),
});

const FAQSchema = z.object({
  question: z.string().trim(),
  answer: z.string().trim(),
});

const KnowledgeBaseSchema = z.object({
  faq: z.array(FAQSchema).optional(),
});

const TelephonySchema = z
  .object({
    outbound: z.string().nullable().optional(),
    inbound: z.string().nullable().optional(),
    provider: z.string().optional(),
  })
  .optional();

const validateTelephony = (data, ctx) => {
  if (data.direction !== "inbound") return;

  if (data.direction === "inbound" && !data.telephony?.inbound) {
    ctx.addIssue({
      code: "custom",
      message: "Please select a inbound phone number to continue",
      path: ["telephony"],
    });
  }
};

// ── Common support contacts schema (reusable across variants)
export const SupportContactsSchema = z.object({
  phoneNumber: z.string().min(1, "Support phone number is required"),
  email: z
    .string()
    .min(1, "Support email is required")
    .refine((val) => z.email().safeParse(val).success, "Invalid email address"),
});

export const AddressDeliverySchema = z
  .object({
    minDays: z.coerce
      .number({ error: "Minimum delivery days is required" })
      .min(1, "Minimum delivery days must be at least 1"),
    maxDays: z.coerce
      .number({ error: "Maximum delivery days is required" })
      .min(1, "Maximum delivery days must be at least 1"),
    supportContacts: SupportContactsSchema,
  })
  .superRefine((data, ctx) => {
    if (
      data.minDays != null &&
      data.maxDays != null &&
      data.minDays > data.maxDays
    ) {
      ctx.addIssue({
        code: "custom",
        message: "Minimum days cannot be greater than maximum days",
        path: ["minDays"],
      });
      ctx.addIssue({
        code: "custom",
        message: "Maximum days cannot be less than minimum days",
        path: ["maxDays"],
      });
    }
  });

// ── COD-to-Prepaid offer sub-schema (reused in step and update schemas)
const CodOfferSchema = z.object({
  paymentLinkValidity: z.coerce
    .number({
      error: "Please set how long the payment link should stay active",
    })
    .min(1, "Payment link validity must be at least 1 hour")
    .max(48, "Payment link validity cannot exceed 48 hours"),
  codFee: z.preprocess(
    (val) => (val === null || val === "" ? undefined : val),
    z
      .number({ error: "COD fee is required" })
      .min(0, "COD fee cannot be negative"),
  ),
  supportContacts: SupportContactsSchema,
});

const EmailConfigSchema = z.object({
  enable: z.boolean().optional(),
  prompt: z.string().trim().min(1, "Email prompt is required when email integration is enabled"),
  htmlTemplate: z.string().optional(),
  to: z.array(z.string().trim().email("Invalid email address in To field")).min(1, "At least one recipient email is required"),
  cc: z.array(z.string().trim().email("Invalid email address in CC field")).optional(),
});

// ── Shared analysisPlan superRefine (used by both step schema and update schema)
const validateAnalysisPlan = (data, ctx) => {
  if (
    data.analysisPlan?.successCriteriaPlanEnabled &&
    !data.analysisPlan?.successCriteriaPlan?.trim()
  ) {
    ctx.addIssue({
      code: "custom",
      message: "Success criteria prompt is required when enabled",
      path: ["analysisPlan", "successCriteriaPlan"],
    });
  }

  if (
    data.analysisPlan?.summaryPlanEnabled &&
    !data.analysisPlan?.summaryPlan?.trim()
  ) {
    ctx.addIssue({
      code: "custom",
      message: "Summary plan prompt is required when enabled",
      path: ["analysisPlan", "summaryPlan"],
    });
  }

  const callInsightPlan = data.analysisPlan?.callInsightPlan || [];
  if (callInsightPlan.length > 0) {
    const keys = callInsightPlan.map((f) => f.key?.trim()).filter(Boolean);
    const hasEmptyKey = callInsightPlan.some((f) => !f.key?.trim());
    const hasEmptyDesc = callInsightPlan.some((f) => !f.description?.trim());
    const hasDuplicates = keys.length !== new Set(keys).size;
    const message = hasDuplicates
      ? "Field names must be unique in Call Insight Plan"
      : "All call insight fields must have a name and description";
    if (hasEmptyKey || hasEmptyDesc || hasDuplicates) {
      ctx.addIssue({
        code: "custom",
        message,
        path: ["analysisPlan", "callInsightPlan"],
      });
    }
  }

  if (data.variant?.config?.email?.enable) {
    const result = EmailConfigSchema.safeParse(data.variant.config.email);
    if (!result.success) {
      result.error.issues.forEach((issue) =>
        ctx.addIssue({
          ...issue,
          path: ["variant", "config", "email", ...issue.path],
        }),
      );
    }
  }
};

const validateSystemPromptTemplate = (data, ctx) => {
  const prompt = data.agent?.systemPrompt || "";
  if (!prompt) return;
  const result = validateLiquidTemplate(prompt);
  if (!result.valid) {
    ctx.addIssue({
      code: "custom",
      message: `Invalid template syntax: ${result.error}`,
      path: ["agent", "systemPrompt"],
    });
  }
};

// ── Update (details page) schema — variant & name are pre-set, not user-editable
export const updateAssistantSchema = z
  .object({
    direction: z.enum(DIRECTION_VALUES),
    variant: z
      .object({
        type: z.enum(VARIANT_VALUES).optional(),
        config: z.any().optional(),
      })
      .optional(),
    agent: z.object({
      identity: AgentIdentitySchema,
      systemPrompt: z.string().optional(),
      firstMessage: z.string().optional(),
      endMessage: z.string().optional(),
      tools: z.any().optional(),
      toolPayload: z.any().optional(),
    }),
    icpContext: z.any().optional(),
    knowledgeBase: KnowledgeBaseSchema.optional(),
    analysisPlan: z.any().optional(),
    telephony: TelephonySchema,
  })
  .superRefine((data, ctx) => {
    // ── Abandoned cart: mode required, additionalFee.cod optional
    if (data.variant?.type === VARIANT_TYPE.abandonedCart) {
      const abandoned = data.variant?.config?.abandoned_cart;
      if (!abandoned?.paymentPlan?.mode) {
        ctx.addIssue({
          code: "custom",
          message: "Please select a payment option to continue",
          path: ["variant", "config", "abandoned_cart", "paymentPlan", "mode"],
        });
      } else {
        const result = AbandonedCartSchema.safeParse(abandoned);
        if (!result.success) {
          result.error.issues.forEach((issue) =>
            ctx.addIssue({
              ...issue,
              path: ["variant", "config", "abandoned_cart", ...issue.path],
            }),
          );
        }
      }
    }

    // ── Custom variant: system prompt required
    if (data.variant?.type === "custom") {
      if (!data.agent?.systemPrompt?.trim()) {
        ctx.addIssue({
          code: "custom",
          message: "System prompt is required",
          path: ["agent", "systemPrompt"],
        });
      }
    }

    validateSystemPromptTemplate(data, ctx);
    validateTelephony(data, ctx);
    validateAnalysisPlan(data, ctx);

    // ── Variable schema: description required for every property
    const variableSchema = data.variant?.config?.variableSchema || [];
    variableSchema.forEach((prop, i) => {
      if (prop.name?.trim() && !prop.description?.trim()) {
        ctx.addIssue({
          code: "custom",
          message: "Description is required",
          path: ["variant", "config", "variableSchema", i, "description"],
        });
      }
    });

    if (data.variant?.type === VARIANT_TYPE.codToPrepaid) {
      const result = CodOfferSchema.safeParse(
        data.variant?.config?.cod_to_prepaid,
      );
      if (!result.success) {
        result.error.issues.forEach((issue) =>
          ctx.addIssue({
            ...issue,
            path: ["variant", "config", "cod_to_prepaid", ...issue.path],
          }),
        );
      }
    }

    if (data.variant?.type === VARIANT_TYPE.addressVerification) {
      const result = AddressDeliverySchema.safeParse(
        data.variant?.config?.address_verification,
      );
      if (!result.success) {
        result.error.issues.forEach((issue) =>
          ctx.addIssue({
            ...issue,
            path: ["variant", "config", "address_verification", ...issue.path],
          }),
        );
      }
    }
  });

// ── Per-step validation schemas
export const stepSchemas = {
  // Step 0: Direction selection
  direction: z.object({
    direction: z.enum(DIRECTION_VALUES, {
      message: "Please select a direction to continue",
    }),
  }),

  // Step 1: Variant selection
  variant: z.object({
    variant: z.object({
      type: z.enum(VARIANT_VALUES, {
        message: "Please select a variant",
      }),
    }),
  }),

  // Step 1: Identity
  identity: z.object({
    name: z
      .string()
      .trim()
      .min(1, "Assistant name is required")
      .max(40, "Name must be 40 characters or less"),
    agent: z.object({
      identity: AgentIdentitySchema,
    }),
    icpContext: z
      .object({
        language: z
          .enum(LANGUAGE_VALUES, { message: "Please select a language" })
          .optional(),
      })
      .optional(),
  }),

  // Step 2: Preferences - mode required, additionalFee.cod optional for cod/both
  preferences: z
    .object({
      variant: z
        .object({
          type: z.string().optional(),
          config: z
            .object({
              abandoned_cart: AbandonedCartSchema.optional(),
            })
            .optional(),
        })
        .optional(),
      icpContext: ICPContextSchema.optional(),
    })
    .superRefine((data, ctx) => {
      const abandoned = data.variant?.config?.abandoned_cart;
      if (!abandoned?.paymentPlan?.mode) {
        ctx.addIssue({
          code: "custom",
          message: "Please select a payment option to continue",
          path: ["variant", "config", "abandoned_cart", "paymentPlan", "mode"],
        });
        return;
      }
      const result = AbandonedCartSchema.safeParse(abandoned);
      if (!result.success) {
        result.error.issues.forEach((issue) =>
          ctx.addIssue({
            ...issue,
            path: ["variant", "config", "abandoned_cart", ...issue.path],
          }),
        );
      }
    }),

  // Step 3 (custom): Custom instructions
  customInstructions: z
    .object({
      agent: z.object({
        systemPrompt: z.string().min(1, "System prompt is required"),
      }),
    })
    .superRefine((data, ctx) => {
      validateSystemPromptTemplate(data, ctx);
    }),

  // Step (cod_to_prepaid): Offer configuration
  cod_to_prepaid: z.object({
    variant: z
      .object({
        config: z.object({ cod_to_prepaid: CodOfferSchema }).optional(),
      })
      .optional(),
  }),

  // Step (address_verification): validate delivery + support
  address_verification: z.object({
    variant: z
      .object({
        config: z
          .object({ address_verification: AddressDeliverySchema })
          .optional(),
      })
      .optional(),
  }),

  // Step 7: Number
  number: z
    .object({
      direction: z.string().optional(),
      telephony: TelephonySchema,
    })
    .superRefine((data, ctx) => {
      validateTelephony(data, ctx);
    }),
};
