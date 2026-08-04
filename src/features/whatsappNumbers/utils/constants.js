import { MessageSquare, PhoneCall } from "lucide-react";

export const STEPS = { PHONE: "phone", OTP: "otp", SUCCESS: "success" };

export const CODE_METHODS = [
  { value: "SMS", label: "SMS", icon: MessageSquare },
  { value: "VOICE", label: "Voice Call", icon: PhoneCall },
];

export const STEP_DOTS = [STEPS.PHONE, STEPS.OTP, STEPS.SUCCESS];
