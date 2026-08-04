import { z } from "zod";

// ── Stage flow item
const StageSchema = z.object({
  stage: z
    .string()
    .trim()
    .min(1, "Stage name is required")
    .max(100, "Stage name must be 100 characters or less"),
  goal: z
    .string()
    .trim()
    .min(1, "Goal is required")
    .max(500, "Goal must be 500 characters or less"),
});

// ── Create schema — all credentials required
export const createWhatsappAssistantSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Account name is required")
    .max(40, "Name must be 40 characters or less"),
  phoneNumber: z.string().trim().min(1, "Please select a WhatsApp number"),
  prompt: z.string().trim().min(1, "System prompt is required"),
  stage_flow: z
    .array(StageSchema)
    .optional()
    .superRefine((flow, ctx) => {
      if (!flow) return;
      flow.forEach((item, i) => {
        if (!item.stage?.trim()) {
          ctx.addIssue({
            code: "custom",
            message: "Stage name is required",
            path: [i, "stage"],
          });
        }
        if (!item.goal?.trim()) {
          ctx.addIssue({
            code: "custom",
            message: "Goal is required",
            path: [i, "goal"],
          });
        }
      });
    }),
});

// ── Update schema — only editable fields after creation
export const updateWhatsappAssistantSchema = z
  .object({
    prompt: z.string().trim().min(1, "System prompt is required"),
    stage_flow: z
      .array(StageSchema)
      .optional()
      .superRefine((flow, ctx) => {
        if (!flow) return;
        flow.forEach((item, i) => {
          if (!item.stage?.trim()) {
            ctx.addIssue({
              code: "custom",
              message: "Stage name is required",
              path: [i, "stage"],
            });
          }
          if (!item.goal?.trim()) {
            ctx.addIssue({
              code: "custom",
              message: "Goal is required",
              path: [i, "goal"],
            });
          }
        });
      }),
  });

// ── Per-section completion checks (used by the hook for step badges)
export const sectionCompletion = {
  basic: (data) => data.name?.trim().length > 0,
  config: (data) => (data.phoneNumber?.trim().length ?? 0) > 0,
  prompt: (data) => data.prompt?.trim().length > 0,
  stages: (data) => (data.stage_flow?.length ?? 0) > 0,
};
