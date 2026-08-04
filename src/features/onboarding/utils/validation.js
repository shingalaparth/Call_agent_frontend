import { SupportContactsSchema } from "@/features/voiceAssistant/utils/createVoiceAssistantValidation";
import { z } from "zod";

// Email optional but validated if entered — extends the shared schema without modifying it
const OnboardingSupportContactsSchema = SupportContactsSchema.extend({
  email: z
    .string()
    .refine(
      (val) => !val || z.email().safeParse(val).success,
      "Enter a valid email",
    )
    .optional()
    .or(z.literal("")),
});

const storeRatingSchema = z
  .string()
  .refine(
    (val) => !val || (Number(val) >= 0 && Number(val) <= 5),
    "Rating must be between 0 and 5",
  )
  .optional();

const nonNegativeStringSchema = z
  .string()
  .refine(
    (val) => !val || Number(val) >= 0,
    "Value must be 0 or greater",
  )
  .optional();

export const shopifyOnboardingSchema = z.object({
  storeName: z.string().min(1, "Store name is required"),
  email: z
    .string()
    .min(1, "Email is required")
    .refine((val) => z.email().safeParse(val).success, "Enter a valid email"),
  currencyCode: z.string().min(1, "Currency is required"),
  timezone: z.string().min(1, "Timezone is required"),
  supportContacts: OnboardingSupportContactsSchema,
  trustSignals: z
    .object({
      valuePropositionOneLiner: z
        .string()
        .min(1, "Store description is required"),
      storeRating: storeRatingSchema,
      customersTillDate: nonNegativeStringSchema,
      totalOrdersFulfilled: nonNegativeStringSchema,
    })
    .optional(),
  policyFramework: z
    .object({
      returnPolicy: z
        .object({
          enabled: z.boolean().nullable().optional(),
          windowDays: z.coerce.number().optional(),
          processingFee: z
            .object({ amount: z.coerce.number().optional() })
            .optional(),
          refundTimelineDays: z.coerce.number().optional(),
        })
        .optional(),
      shippingPolicy: z
        .object({
          enabled: z.boolean().nullable().optional(),
          deliveryTimeline: z
            .object({
              minDays: z.coerce.number().optional(),
              maxDays: z.coerce.number().optional(),
            })
            .superRefine((data, ctx) => {
              if (
                data.minDays != null &&
                data.maxDays != null &&
                data.minDays > data.maxDays
              ) {
                ctx.addIssue({
                  code: "custom",
                  message: "Min days cannot be greater than max days",
                  path: ["minDays"],
                });
                ctx.addIssue({
                  code: "custom",
                  message: "Max days cannot be less than min days",
                  path: ["maxDays"],
                });
              }
            })
            .optional(),
          freeShippingMinOrderValue: z.coerce.number().optional(),
        })
        .optional(),
    })
    .optional(),
});

// ── Per-step schemas (used for safeParse + toast on next click)

const step1Base = z.object({
  storeName: z.string().min(1, "Store name is required"),
  email: z
    .string()
    .min(1, "Email is required")
    .refine((val) => z.email().safeParse(val).success, "Enter a valid email"),
});

const step2Schema = z.object({
  trustSignals: z.object({
    valuePropositionOneLiner: z
      .string()
      .min(1, "Store description is required"),
    storeRating: storeRatingSchema,
    customersTillDate: nonNegativeStringSchema,
    totalOrdersFulfilled: nonNegativeStringSchema,
  }),
});

const step3Schema = z.object({
  supportContacts: OnboardingSupportContactsSchema,
  currencyCode: z.string().min(1, "Currency is required"),
  timezone: z.string().min(1, "Timezone is required"),
  policyFramework: z
    .object({
      shippingPolicy: z
        .object({
          deliveryTimeline: z
            .object({
              minDays: z.coerce.number().optional(),
              maxDays: z.coerce.number().optional(),
            })
            .superRefine((data, ctx) => {
              if (
                data.minDays != null &&
                data.maxDays != null &&
                data.minDays > data.maxDays
              ) {
                ctx.addIssue({
                  code: "custom",
                  message: "Min shipping days cannot be greater than max days",
                  path: ["minDays"],
                });
              }
            })
            .optional(),
        })
        .optional(),
    })
    .optional(),
});

export const getStepSchema = (step) => {
  if (step === 1) return step1Base;
  if (step === 2) return step2Schema;
  if (step === 3) return step3Schema;
  return null;
};
