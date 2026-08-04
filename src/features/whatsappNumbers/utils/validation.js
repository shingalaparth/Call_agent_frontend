import { z } from "zod";

export const VERTICAL_OPTIONS = [
  { value: "OTHER", label: "Other" },
  { value: "AUTO", label: "Automotive" },
  { value: "BEAUTY", label: "Beauty & Personal Care" },
  { value: "APPAREL", label: "Apparel & Clothing" },
  { value: "EDU", label: "Education" },
  { value: "ENTERTAIN", label: "Entertainment" },
  { value: "EVENT_PLAN", label: "Event Planning" },
  { value: "FINANCE", label: "Finance" },
  { value: "GROCERY", label: "Grocery" },
  { value: "GOVT", label: "Government" },
  { value: "HOTEL", label: "Hotel & Lodging" },
  { value: "HEALTH", label: "Health & Wellness" },
  { value: "NONPROFIT", label: "Non-Profit" },
  { value: "PROF_SERVICES", label: "Professional Services" },
  { value: "RETAIL", label: "Retail" },
  { value: "TRAVEL", label: "Travel & Tourism" },
  { value: "RESTAURANT", label: "Restaurant & Food" },
  { value: "ALCOHOL", label: "Alcohol" },
  { value: "ONLINE_GAMBLING", label: "Online Gambling" },
  { value: "PHYSICAL_GAMBLING", label: "Physical Gambling" },
  { value: "OTC_DRUGS", label: "OTC Drugs" },
  { value: "MATRIMONY_SERVICE", label: "Matrimony Service" },
];

const VERTICAL_VALUES = VERTICAL_OPTIONS.map((v) => v.value);

export const profileSchema = z.object({
  about: z.string().trim().optional(),
  address: z.string().trim().optional(),
  description: z.string().trim().optional(),
  email: z.union([z.literal(""), z.string().trim().email("Enter a valid email address")]).optional(),
  vertical: z.enum(["", ...VERTICAL_VALUES]).optional(),
  websitesRaw: z.string().trim().optional(),
});
