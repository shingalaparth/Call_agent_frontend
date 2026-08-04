import { z } from "zod";

// valueAsNumber: true in react-hook-form sends NaN for empty inputs — z.number() rejects it.
// This preprocessor converts NaN → undefined so .optional() handles it cleanly.
const nanToUndef = (v) => (typeof v === "number" && isNaN(v) ? undefined : v);
const optNum = (schema) => z.preprocess(nanToUndef, schema.optional());

export const commonOnboardingFields = {
  name: z.string().trim().min(1, "Name is required"),
  currencyCode: z.string().trim().length(3).toUpperCase(),
  timezone: z.string().trim().min(1, "Timezone is required"),
  supportContacts: z.object({
    phoneNumber: z.string().trim().min(1, "Phone number is required"),
    email: z.string().email().toLowerCase().optional().or(z.literal("")),
  }),
};

/**
 * Onboard Shopify Workspace
 */
export const onboardShopifySchema = z.object({
  ...commonOnboardingFields,
  trustSignals: z
    .object({
      customersTillDate: optNum(z.number().min(0)),
      totalOrdersFulfilled: optNum(z.number().min(0)),
      storeRating: optNum(z.number().min(0).max(5)),
      valuePropositionOneLiner: z
        .string()
        .trim()
        .min(1, "Description is required"),
    })
    .strict(),
  policyFramework: z
    .object({
      returnPolicy: z
        .object({
          windowDays: optNum(z.number().min(0)),
          processingFee: z
            .object({
              amount: optNum(z.number().min(0)),
            })
            .strict(),
          refundTimelineDays: optNum(z.number().min(0)),
        })
        .strict(),
      shippingPolicy: z
        .object({
          deliveryTimeline: z
            .object({
              minDays: optNum(z.number().min(0)),
              maxDays: optNum(z.number().min(0)),
            })
            .strict(),
          freeShippingMinOrderValue: optNum(z.number().min(0)),
        })
        .strict(),
      codPolicy: z
        .object({
          enabled: z.boolean().optional(),
          additionalFee: z
            .object({
              amount: optNum(z.number().min(0)),
            })
            .strict(),
        })
        .strict(),
    })
    .strict()
    .optional(),
});
// .strict(); // Removing outer strict for now as useForm might pass extra fields, but the schema structure implies it. Can add back if needed.

/**
 * Onboard Workspace (school, custom, etc.)
 */
export const onboardWorkspaceSchema = z.object({
  ...commonOnboardingFields,
  trustSignals: z
    .object({
      valuePropositionOneLiner: z
        .string()
        .trim()
        .min(1, "Description is required"),
    })
    .strict(),
});
// .strict();
