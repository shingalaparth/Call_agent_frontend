import { isValidUrl } from "@/shared/utils/url";
import { z } from "zod";

export const apiToolSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  description: z
    .string()
    .trim()
    .min(1, "Description is required"),
  method: z.enum(["get", "post", "put", "patch", "delete"], {
    required_error: "Method is required",
  }),
  url: z
    .string()
    .trim()
    .min(1, "URL is required")
    .refine(isValidUrl, "Must be a valid URL starting with http:// or https://"),
});
