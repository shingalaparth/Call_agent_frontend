import { z } from "zod";

const timeSlotSchema = z.object({
  startTime: z.string().min(1, "Start time is required"),
  endTime: z.string().min(1, "End time is required"),
});

export const campaignFormSchema = z.object({
  campaignName: z
    .string()
    .min(1, "Campaign name is required")
    .regex(
      /^[a-zA-Z0-9\s-]+$/,
      "Only letters, numbers, spaces, and hyphens are allowed",
    ),

  selectedAssistant: z.string().min(1, "Please select an assistant"),
  startDate: z.date().nullable().optional(),
  endDate: z.date().nullable().optional(),
  slots: z.array(timeSlotSchema).min(1, "At least one time slot is required"),
  retryCount: z.coerce.number().min(0, "Retry count is required"),

  reAttemptPeriod: z.coerce
    .number()
    .min(60, "Re-attempt period must be at least 60 seconds")
    .max(3600, "Re-attempt period cannot exceed 1 hour"),

  maxConcurrentCalls: z.coerce.number().min(1),

  maximumCallDuration: z.coerce
    .number()
    .min(60)
    .max(600, "Maximum call duration must be between 60 and 600 seconds"),

  maxRescheduledCount: z.coerce.number().min(0).max(5),

  timezone: z.string().min(1, "Timezone is required"),
  country: z.string(),
  countryCode: z.string(),
  allowDuplicateContacts: z.boolean(),
}).refine(
  (data) => {
    if (data.startDate && data.endDate) {
      return data.endDate >= data.startDate;
    }
    return true;
  },
  {
    message: "End date cannot be before start date",
    path: ["endDate"],
  },
);

const convertToMinutes = (time) => {
  if (!time) return 0;
  const [timePart, modifier] = time.split(" ");
  let [hours, minutes] = timePart.split(":").map(Number);

  if (modifier === "AM" && hours === 12) hours = 0;
  if (modifier === "PM" && hours !== 12) hours += 12;

  return hours * 60 + (minutes || 0);
};

export const validateTimeSlots = (slots) => {
  const sortedSlots = [...slots].sort(
    (a, b) => convertToMinutes(a.startTime) - convertToMinutes(b.startTime),
  );

  for (let i = 0; i < sortedSlots.length; i++) {
    const { startTime, endTime } = sortedSlots[i];
    const start = convertToMinutes(startTime);
    const end = convertToMinutes(endTime);

    if (start >= end) {
      return `End time must be after start time for slot ${startTime} - ${endTime}`;
    }

    if (i > 0) {
      const prevEnd = convertToMinutes(sortedSlots[i - 1].endTime);
      if (start < prevEnd) {
        return `Time slots cannot overlap. Slot ${startTime} - ${endTime} overlaps with a previous slot`;
      }
    }
  }

  return null;
};
